const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { Script } = require('node:vm');
const { setTimeout: delay } = require('node:timers/promises');
const { JSDOM } = require('jsdom');

const source = fs.readFileSync(require.resolve('../FluxSwift.user.js'), 'utf8');
// Expose the private closure only inside an offline DOM. The installed script has no test API.
const script = new Script(source.replace('main.init();', () => `
    window.fixture = {
        base, config, download, mount, temp,
        drives: { $baidu, $aliyun, $mcloud, $tcloud, $xunlei, $guangya, $quark, $uc, $123pan }
    };`), { filename: 'FluxSwift.user.js' });
const libs = ['jquery', 'sweetalert2/dist/sweetalert2.js'].map(name =>
    new Script(fs.readFileSync(require.resolve(name), 'utf8'), { filename: name }));

const filename = '报价 & 项目计划 第 2 版.pdf';
const size = 123456;
const session = 'fixture=fake-session';
const file = { file: true, file_name: filename, size, fid: 'a' };
const drives = {
    $baidu:   ['pan.baidu.com/disk/main', 'd.pcs.baidu.com', { isdir: 0, server_filename: filename, size }],
    $aliyun:  ['www.alipan.com/drive/file/all', 'cn-beijing-data.aliyundrive.net', { type: 'file', name: filename, size }],
    $mcloud:  ['yun.139.com/w', 'download.yun.139.com', { contentID: 'a', contentName: filename, contentSuffix: 'pdf', contentSize: String(size) }],
    $tcloud:  ['cloud.189.cn/web/main', 'download.cloud.189.cn', { isFolder: false, fileName: filename, size }],
    $xunlei:  ['pan.xunlei.com/', 'vod0780-aliyun04-vip-lixian.xunlei.com', { kind: 'drive#file', name: filename, size }],
    $guangya: ['www.guangyapan.com/', 'file.guangyacdn.com', { resType: 1, fileName: filename, fileSize: size }],
    $quark:   ['pan.quark.cn/list#/list/all', 'dl-pc-zb.drive.quark.cn', file],
    $uc:      ['drive.uc.cn/list', 'dl.drive.uc.cn', file],
    $123pan:  ['www.123pan.com/', 'download.123pan.cn', { Type: 0, FileName: filename, Size: size }]
};

const single = '[action="sendto"][type="fluxdown"]';
const all = '[action="all"][type="sendto.fluxdown"]';
const entry = '.pl-button-mode[data-mode="fluxdown"]';
const ok = { status: 200, response: { success: true, app: 'FluxDown', version: '0.6.14' } };

function fixture(t, key = '$quark', { storage = new Map(), platform, page } = {}) {
    const [origin, cdn, fields] = drives[key];
    const dom = new JSDOM('<!doctype html><div id="toolbar"></div><button class="ant-btn css-flex css-var-pan"></button>', {
        url: 'https://' + (page ?? origin), runScripts: 'outside-only', pretendToBeVisual: true
    });
    t.after(() => dom.window.close());
    const w = dom.window;
    if (platform) Object.defineProperty(w.navigator, 'platform', { value: platform });
    const calls = [];
    const replies = [];
    const commands = new Map();
    const lookups = [];
    Object.assign(w, {
        unsafeWindow: w, scrollTo() {}, structuredClone,
        GM_info: { script: { name: 'FluxSwift', version: require('../package.json').version } },
        GM_getValue: (k, fallback) => storage.has(k) ? structuredClone(storage.get(k)) : fallback,
        GM_setValue: (k, v) => storage.set(k, structuredClone(v)),
        GM_deleteValue: k => storage.delete(k),
        GM_registerMenuCommand: (label, callback) => commands.set(label, callback),
        GM_xmlhttpRequest(req) {
            calls.push(req);
            const reply = replies.shift() ?? ok;
            queueMicrotask(() => req.onload({ ...reply, responseText: JSON.stringify(reply.response) }));
            return { abort() {} };
        }
    });
    for (const lib of libs) lib.runInContext(dom.getInternalVMContext());
    script.runInContext(dom.getInternalVMContext());
    w.console.info = () => {};
    const { base, config, download, mount, temp } = w.fixture;
    const $ = w.jQuery;
    w.document.cookie = session + '; Path=/';
    $.fx.off = true;
    base.initDefaultConfig();
    base.applyFluxVisibility();
    base.registerMenuCommand();
    base.sleep = async () => {};
    base.addPageListener();
    download.addPageListener();
    temp.mount = $('<div>').addClass(mount).appendTo(w.document.body);
    temp.main = w.fixture.drives[key];

    // Run each real provider's menu builder and getLink(). Replace only the toolbar,
    // provider selection and network data sources, never the field/header mappings.
    const wait = base.waitForKeyElements;
    const anchor = $('#toolbar');
    base.waitForKeyElements = (selector, attach) => {
        if (selector === config[key].mount[temp.main.detectPage()]) attach(anchor);
    };
    temp.main.addButton();
    base.waitForKeyElements = wait;
    const items = [{ ...fields }];
    const link = i => 'https://' + cdn + '/file-' + i + '?sign=abc%2B123&part=1';
    const resolveLink = (row, index) => {
        const id = row.fixtureIndex ?? index;
        lookups.push(id);
        return link(id);
    };
    Object.assign(temp.main, {
        getSelectedList: key === '$guangya' ? async () => items : () => items,
        getSocialToken: async () => 'mock-social',
        getToken: () => 'mock-token',
        getUUID: () => 'mock-uuid',
        getFileUrl: async (row, index) => ({ index, downloadUrl: resolveLink(row, index) }),
        getFilesUrl: async rows => rows.map((row, i) => ({
            ...row, [key === '$baidu' ? 'dlink' : 'downloadUrl']: resolveLink(row, i)
        }))
    });
    storage.set('baidu_access_token', 'mock-baidu-token');
    base.getStorage = () => ({ token_type: 'Bearer', access_token: 'mock' });
    base.post = async (_, { fids }) => ({
        code: 0,
        data: Array.from(fids, fid => {
            const i = items.findIndex(row => row.fid === fid);
            return { ...items[i], download_url: resolveLink(items[i], i) };
        })
    });

    async function open(mode = 'fluxdown') {
        await press('.pl-button-mode[data-mode="' + mode + '"]');
        assert.equal(temp.mode, mode);
        assert.equal(w.Swal.getTitle().textContent, config.base.dom.method[mode].title);
    }
    async function press(selector) {
        const btn = $(selector);
        assert.equal(btn.length, 1, selector);
        // jsdom's synthetic events are never trusted. Model the browser-to-jQuery
        // boundary here and independently exercise the untrusted case below.
        btn.trigger($.Event('click', { originalEvent: { isTrusted: true, preventDefault() {}, stopPropagation() {} } }));
        await delay(0);
    }
    return { w, $, open, press, calls, replies, items, link, base, config, temp, storage, commands, lookups };
}

for (const key of Object.keys(drives)) {
    test(key + ' transfers the selected file via the native confirmation endpoint', async t => {
        const { $, open, press, calls, link, w, config } = fixture(t, key);
        assert.equal($(entry).length, 1);
        assert.match($(entry).text(), /FluxDown/);
        assert.equal($('.pl-button-mode[data-mode="api"]').length, 1);
        await open();
        assert.equal(calls.length, 0);
        assert.equal($(all).length, 0);
        await press(single);
        const posts = calls.filter(r => r.method === 'POST');
        assert.equal(posts.length, 1);
        const request = posts[0];
        assert.equal(request.url, 'http://127.0.0.1:17800/download');
        assert.ok(request.headers['X-FluxDown-Client']);
        assert.equal(request.headers.Origin, undefined);
        assert.equal(request.headers.Cookie, undefined);
        const body = JSON.parse(request.data);
        assert.equal(body.filename, filename);
        assert.equal(body.fileSize, size);
        assert.equal(body.url, link(0) + (key === '$baidu' ? '&access_token=mock-baidu-token' : ''));
        assert.equal(body.referrer, w.location.origin + '/');
        assert.ok(!body.saveDir);
        if (['$quark', '$uc'].includes(key)) {
            assert.equal(body.cookies, session);
            assert.equal(body.headers['User-Agent'], config[key].api.ua.main);
        } else {
            assert.ok(!body.cookies);
        }
        if (key === '$uc') assert.equal(body.headers['Sec-Ch-Ua'], config.$uc.api.ua.secCh);
        if (['$baidu', '$guangya'].includes(key)) assert.equal(body.headers['User-Agent'], config[key].api.ua.downloadLink);
    });
}

test('API mode keeps its normal, enhanced and IDM buttons alongside FluxDown', async t => {
    const { $, open, calls, press } = fixture(t);
    await open('api');
    for (const selector of ['[type="normal"]', '[type="enhance"]', '[action="sendto"][type="idm"]', single]) {
        assert.equal($(selector).length, 1, selector);
    }
    $(single)[0].click();
    await delay(0);
    assert.equal(calls.length, 0, 'a page script cannot initiate a native transfer');
    await Promise.all([press(single), press(single)]);
    assert.equal(calls.filter(r => r.method === 'POST').length, 1);
});

test('bulk handoff preserves individual filenames without resubmitting a sent file', async t => {
    const { $, open, calls, press, items } = fixture(t);
    items.push({ ...file, file_name: '第二个.txt', fid: 'b', size: 17 });
    items.push({ ...file, file_name: '第三个.txt', fid: 'c', size: 23 });
    await open();
    assert.equal($(single).length, 3);
    await press('.item[data-index="1"] ' + single);
    await press(all);
    const posts = calls.filter(r => r.method === 'POST');
    assert.equal(posts.length, 3);
    assert.ok(posts.every(r => r.url === 'http://127.0.0.1:17800/download'));
    assert.deepEqual(posts.map(r => JSON.parse(r.data).filename).sort(), items.map(f => f.file_name).sort());
});

test('an unrelated service on the selected port never receives the signed URL or credentials', async t => {
    const { open, calls, replies, press, base } = fixture(t);
    base.setValue('fluxswift', { token: 'private-test-key', port: 17808 });
    replies.push({ status: 200, response: { success: true, app: 'Different service' } });
    await open();
    await press(single);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'http://127.0.0.1:17808/ping');
    assert.doesNotMatch(JSON.stringify(calls), /private-test-key|fake-session|abc%2B123/);
});

test('rejected takeover can be retried and never falls back to immediate downloads', async t => {
    const { $, open, calls, replies, press, base } = fixture(t);
    base.setValue('fluxswift', { token: 'fixture-only', port: 17808 });
    replies.push(ok, { status: 403, response: { success: false } });
    await open();
    await press(single);
    assert.ok(!$(single)[0].disabled);
    await press(single);
    const posts = calls.filter(r => r.method === 'POST');
    assert.equal(posts.length, 2);
    assert.ok(posts.every(r => r.url === 'http://127.0.0.1:17808/download'));
    assert.ok(posts.every(r => r.headers['X-FluxDown-Token'] === 'fixture-only'));
});

test('menus persist across page loads; only FluxDown and restore do not erase RPC settings', async t => {
    const { w, $, base, storage } = fixture(t);
    const visible = mode => w.getComputedStyle($('[data-mode="' + mode + '"]')[0]).display !== 'none';
    const others = ['api', 'aria2', 'curl', 'bitcomet', 'abdm'];
    const rpc = base.getValue('setting_aria2_rpc');
    const menu = $('.pl-button-mode.listener-open-setting');
    assert.equal(menu.length, 1);
    menu[0].click();
    await delay(0);
    const button = key => $('[data-fs-preset="' + key + '"]')[0];
    assert.equal($('[data-fs-toggle]').length, 6);
    $('[data-fs-toggle="aria2"]')[0].click();
    assert.ok(!visible('aria2') && visible('curl'));
    const next = fixture(t, '$aliyun', { storage });
    next.base.applyFluxVisibility();
    assert.equal(next.w.getComputedStyle(next.$('[data-mode="aria2"]')[0]).display, 'none');
    button('only').click();
    assert.ok(others.every(mode => !visible(mode)));
    assert.ok(visible('fluxdown') && w.getComputedStyle(menu[0]).display !== 'none');
    button('all').click();
    assert.ok([...others, 'fluxdown'].every(visible));
    assert.deepEqual(base.getValue('setting_aria2_rpc'), rpc);
    $('[data-fs-toggle="idm"]')[0].click();
    await next.open('api');
    next.base.applyFluxVisibility();
    assert.equal(next.w.getComputedStyle(next.$('[action="sendto"][type="idm"]')[0]).display, 'none');
    assert.notEqual(next.w.getComputedStyle(next.$('[action="download"][type="normal"]')[0]).display, 'none');
});

test('the settings form never renders a saved token and does not move it to a different port', async t => {
    const { $, base, w } = fixture(t);
    base.setValue('fluxswift', { token: 'private-test-key', port: 17800 });
    base.showSetting();
    await delay(0);
    assert.equal($('[data-fs-token]').attr('type'), 'password');
    assert.equal($('[data-fs-token]').val(), '');
    assert.ok(!w.document.body.innerHTML.includes('private-test-key'));
    $('[data-fs-port]').val('17808');
    $('[data-fs-save]')[0].click();
    assert.equal(base.fluxSettings().port, 17800);
    $('[data-fs-token]').val('replacement');
    $('[data-fs-save]')[0].click();
    assert.equal(base.fluxSettings().port, 17808);
    assert.equal(base.fluxSettings().token, 'replacement');
    assert.equal($('[data-fs-token]').val(), '');
    $('[data-fs-clear]')[0].click();
    assert.equal(base.fluxSettings().token, '');
});

test('Quark rejects credential forwarding to unrelated or insecure hosts', async t => {
    const { open, temp, w } = fixture(t);
    await open();
    const { download } = w.fixture;
    for (const url of ['https://quark.cn.invalid/file', 'http://drive.quark.cn/file',
        'https://unrelated.invalid@drive.quark.cn/file', 'https://drive.quark.cn:8888/file',
        'https://drive.quark.cn/file\nhttps://example.org/']) {
        temp.files[0][0].download_url = url;
        assert.throws(() => download.fluxPayload(0), url);
    }
});

test('Baidu validates the destination before forwarding its access token', async t => {
    const { open, temp, w } = fixture(t, '$baidu');
    await open();
    temp.files[0][0].dlink = 'https://baidupcs.com.invalid/file';
    assert.throws(() => w.fixture.download.fluxPayload(0));
});

test('native handoff uses the provider result even if the page changes data-link', async t => {
    const { $, open, calls, press, items, link } = fixture(t);
    items[0].file_name = 'D:\\Reports\\项目计划.pdf';
    await open();
    $(single).closest('.item').attr('data-link', 'https://unrelated.invalid/');
    await press(single);
    const submitted = JSON.parse(calls.find(r => r.method === 'POST').data);
    assert.equal(submitted.filename, '项目计划.pdf');
    assert.equal(submitted.url, link(0));
});

test('closing the dialog before ping resolves prevents task submission', async t => {
    const { $, open, calls, press, w } = fixture(t);
    await open();
    const pending = press(single);
    w.Swal.close();
    await pending;
    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, 'GET');
    assert.equal($(single).length, 0);
});

for (const [platform, terminal] of [['MacIntel', 'mt'], ['Win32', 'wc']]) {
    test(platform + ' uses its terminal default and a portable, directory-free FluxDown request', async t => {
        const { open, press, calls, base } = fixture(t, '$quark', { platform });
        assert.equal(base.getValue('setting_curl_terminal'), terminal);
        await open();
        await press(single);
        const post = calls.find(req => req.method === 'POST');
        assert.equal(post.url, 'http://127.0.0.1:17800/download');
        assert.equal(JSON.parse(post.data).saveDir, undefined);
    });
}

test('Quark shares use the refreshed share cookie rather than the personal session', async t => {
    const { w, base, open, press, calls, link } = fixture(t, '$quark', { page: 'pan.quark.cn/s/Example' });
    w.document.cookie = '__pugs=old-example; Path=/';
    base.post = async () => ({
        responseHeaders: { 'Set-Cookie': { __pugs: 'renewed-example' } },
        response: { code: 0, data: [{ ...file, download_url: link(0) }] }
    });
    await open();
    await press(single);
    const post = calls.find(req => req.method === 'POST');
    assert.equal(JSON.parse(post.data).cookies, '__pugs=renewed-example');
});

test('invalid links do not create a clickable transfer or change the file index', async t => {
    const { $, open, press, calls, base, link } = fixture(t);
    base.post = async () => ({
        code: 0, data: [
            { ...file, file_name: '不可用.zip', download_url: 'invalid' },
            { ...file, file_name: '可用.zip', download_url: link(1) }
        ]
    });
    await open();
    assert.equal($(all).length, 0);
    await press(single);
    const post = calls.find(req => req.method === 'POST');
    assert.equal(JSON.parse(post.data).filename, '可用.zip');
});

function toolbar($) {
    const wrapper = $('.pl-button').first();
    return wrapper.find('button').first()[0] || wrapper[0];
}

function toolbarLabel($) {
    const copy = $('.pl-button').first().clone();
    copy.find('.pl-dropdown-menu').remove();
    return copy.text().replace(/\s+/g, '');
}

function onlyFixture(t, key = '$quark', page) {
    return fixture(t, key, { page, storage: new Map([['fluxswift', { only: true }]]) });
}

const secondName = '单独获取 第二份.pdf';
function addSecondFile(items) {
    const second = { ...items[0], fixtureIndex: 1 };
    for (const key of Object.keys(second)) {
        if (second[key] === filename) second[key] = secondName;
        if (second[key] === 'a') second[key] = 'b';
    }
    items.push(second);
}

for (const key of Object.keys(drives)) {
    test(key + ' FluxDown-only sends a single selection once without opening the list', async t => {
        const { $, press, base, calls, lookups, link } = onlyFixture(t, key);
        const dialogs = t.mock.method(base, 'showMainDialog');
        await delay(0);
        assert.equal(toolbarLabel($), 'FluxDown下载');
        assert.equal($('.pl-button .pl-button-mode').length, 0);
        const target = toolbar($);
        target.click();
        await delay(0);
        assert.deepEqual(lookups, [], 'untrusted page clicks cannot resolve links');
        assert.equal(calls.length, 0);
        await Promise.all([press(target), press(target)]);
        assert.deepEqual(lookups, [0]);
        assert.equal(dialogs.mock.callCount(), 0);
        assert.equal($(single).length, 0);
        const posts = calls.filter(req => req.method === 'POST');
        assert.equal(posts.length, 1);
        assert.equal(posts[0].url, 'http://127.0.0.1:17800/download');
        const body = JSON.parse(posts[0].data);
        assert.equal(body.filename, filename);
        assert.equal(body.url, link(0) + (key === '$baidu' ? '&access_token=mock-baidu-token' : ''));
        assert.equal(body.saveDir, undefined);
    });

    test(key + ' FluxDown-only defers each link lookup to its own row', async t => {
        const { $, press, items, calls, lookups, link, temp } = onlyFixture(t, key);
        addSecondFile(items);
        await delay(0);
        await press(toolbar($));
        assert.equal($(single).length, 2);
        const row = i => $('.item[data-index="' + i + '"]');
        assert.ok(row(0).text().includes(filename));
        assert.ok(row(1).text().includes(secondName));
        assert.deepEqual(lookups, []);
        assert.equal(calls.length, 0);
        // A changed selection behind the dialog must not replace its snapshot.
        temp.main.getSelectedList = () => [];
        const second = row(1).find(single)[0];
        second.click();
        await delay(0);
        assert.deepEqual(lookups, []);
        await Promise.all([press(second), press(second)]);
        assert.deepEqual(lookups, [1]);
        const bodies = () => calls.filter(req => req.method === 'POST').map(req => JSON.parse(req.data));
        assert.deepEqual(bodies().map(body => body.filename), [secondName]);
        assert.equal(bodies()[0].url, link(1) + (key === '$baidu' ? '&access_token=mock-baidu-token' : ''));
        await press(row(0).find(single)[0]);
        assert.deepEqual(lookups, [1, 0]);
        assert.deepEqual(bodies().map(body => body.filename), [secondName, filename]);
    });
}

test('FluxDown-only persists, blocks page settings and can be disabled from the userscript menu', async t => {
    const normal = fixture(t);
    assert.equal(normal.base.fluxSettings().only, false);
    normal.$('.listener-open-setting')[0].click();
    await delay(0);
    normal.$('[data-fs-toggle="aria2"]')[0].click();
    normal.$('[data-fs-only]')[0].click();
    await delay(0);
    assert.equal(toolbarLabel(normal.$), 'FluxDown下载');
    assert.equal(normal.base.fluxSettings().only, true);

    const { w, $, base, commands, press, calls, open } = fixture(t, '$quark', { storage: normal.storage });
    await delay(0);
    assert.equal(toolbarLabel($), 'FluxDown下载');
    // A stale or page-created settings entry must not get past the delegated handler.
    const stale = $('<button class="pl-button-mode listener-open-setting">助手设置</button>').appendTo('body');
    await press(stale[0]);
    assert.equal($('[data-fs-only]').length, 0);
    assert.equal(calls.length, 0);
    stale.remove();
    commands.get('⚙️ 设置')();
    await delay(0);
    assert.ok($('[data-fs-only]')[0].checked);
    $('[data-fs-only]')[0].click();
    await delay(0);
    assert.equal(base.fluxSettings().only, false);
    assert.equal(toolbarLabel($), '下载助手');
    assert.equal(w.getComputedStyle($('[data-mode=aria2]')[0]).display, 'none');
    assert.notEqual(w.getComputedStyle($('[data-mode=api]')[0]).display, 'none');
    w.Swal.close();
    await press(toolbar($));
    assert.equal(calls.length, 0);
    await open();
    assert.equal($(single).length, 1);
    assert.equal(calls.length, 0);
});

test('Quark FluxDown-only skips empty selections and folders, then recovers after a failed lookup', async t => {
    const { $, items, base, calls, lookups, press } = onlyFixture(t);
    items.length = 0;
    await delay(0);
    await press(toolbar($));
    items.push({ ...file, file: false });
    await press(toolbar($));
    assert.deepEqual(lookups, []);
    assert.equal(calls.length, 0);
    items[0].file = true;
    const post = base.post;
    base.post = async () => ({ code: 31001 });
    await press(toolbar($));
    assert.equal(calls.some(req => req.method === 'POST'), false);
    assert.equal($(single).length, 0);
    base.post = post;
    await press(toolbar($));
    assert.deepEqual(lookups, [0]);
    assert.equal(calls.filter(r => r.method === 'POST').length, 1);
});

test('Quark FluxDown-only keeps a failed row available for retry without sending its siblings', async t => {
    const { $, items, press, base, calls, lookups } = onlyFixture(t);
    addSecondFile(items);
    await delay(0);
    await press(toolbar($));
    const second = '.item[data-index="1"] ' + single;
    const post = base.post;
    base.post = async () => ({ code: 31001 });
    await press(second);
    assert.equal(calls.some(req => req.method === 'POST'), false);
    assert.equal($(single).length, 2);
    assert.ok(!$(second)[0].disabled);
    base.post = post;
    await press(second);
    assert.deepEqual(lookups, [1]);
    assert.deepEqual(calls.filter(req => req.method === 'POST').map(req => JSON.parse(req.data).filename), [secondName]);
});

test('Quark FluxDown-only ignores a lookup returned after closing the list', async t => {
    const { w, $, items, press, base, calls } = onlyFixture(t);
    addSecondFile(items);
    await delay(0);
    await press(toolbar($));
    const post = base.post;
    let finish;
    base.post = (...args) => new Promise(resolve => { finish = () => resolve(post(...args)); });
    await press('.item[data-index="1"] ' + single);
    w.Swal.close();
    finish();
    await delay(0);
    assert.equal($(single).length, 0);
    assert.equal(calls.some(req => req.method === 'POST'), false);
});

test('Quark FluxDown-only keeps mixed selections in the list and skips folders', async t => {
    const { $, items, calls, lookups, press } = onlyFixture(t);
    items.push({ file: false, file_name: '文件夹', fid: 'folder' });
    await press(toolbar($));
    assert.equal($(single).length, 1);
    assert.equal($(all).length, 0);
    assert.ok($('.item .name').text().includes(filename));
    assert.ok(!$('.item .name').text().includes('文件夹'));
    assert.deepEqual(lookups, []);
    assert.equal(calls.length, 0);
    await press(single);
    assert.deepEqual(lookups, [0]);
    assert.equal(calls.filter(req => req.method === 'POST').length, 1);
});

for (const [key, page] of [['$quark', 'pan.quark.cn/s/Example'], ['$uc', 'drive.uc.cn/s/Example']]) {
    test(key + ' FluxDown-only share sends only the requested file with its own share token', async t => {
        const { $, base, items, calls, lookups, press } = onlyFixture(t, key, page);
        addSecondFile(items);
        items.forEach(row => Object.assign(row, { share_fid_token: 'ticket-' + row.fid, stoken: 'share' }));
        const post = base.post;
        let params;
        base.post = async (url, data) => {
            params = data;
            const response = await post(url, data);
            if (key === '$uc') return response;
            return { response, responseHeaders: { 'Set-Cookie': { __pugs: 'renewed-example' } } };
        };
        await press(toolbar($));
        assert.equal($(single).length, 2);
        assert.deepEqual(lookups, []);
        await press('.item[data-index="1"] ' + single);
        assert.deepEqual(lookups, [1]);
        assert.deepEqual(Array.from(params.fids), ['b']);
        assert.deepEqual(Array.from(params.fids_token), ['ticket-b']);
        assert.equal(params.pwd_id, 'Example');
        assert.equal(params.stoken, 'share');
        const body = JSON.parse(calls.find(req => req.method === 'POST').data);
        assert.equal(body.filename, secondName);
        assert.equal(body.cookies, key === '$quark' ? '__pugs=renewed-example' : session);
    });
}

test('FluxDown-only does not initiate downloads or saves on transfer-only Aliyun shares', async t => {
    const { $, calls, lookups, press } = onlyFixture(t, '$aliyun', 'www.alipan.com/s/Example');
    let saves = 0;
    $('<button class="btn-save--test">保存</button>').appendTo('body').on('click', () => saves++);
    assert.equal(toolbarLabel($), 'FluxDown下载');
    await press(toolbar($));
    assert.equal(saves, 0);
    assert.equal($(single).length, 0);
    assert.deepEqual(lookups, []);
    assert.equal(calls.length, 0);
    assert.match($('body').text(), /保存.*网盘/);
});

test('Quark FluxDown-only drops a direct request if the user navigates during lookup', async t => {
    const { $, w, press, base, calls, lookups } = onlyFixture(t);
    const post = base.post;
    base.post = async (...args) => {
        const response = await post(...args);
        w.location.hash = '#/list/all/another-folder';
        return response;
    };
    await press(toolbar($));
    assert.deepEqual(lookups, [0]);
    assert.equal(calls.some(req => req.method === 'POST'), false);
});
