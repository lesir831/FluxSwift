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
    Object.assign(w, {
        unsafeWindow: w, scrollTo() {}, structuredClone,
        GM_info: { script: { name: 'FluxSwift', version: '1.0.0' } },
        GM_getValue: (k, fallback) => storage.has(k) ? structuredClone(storage.get(k)) : fallback,
        GM_setValue: (k, v) => storage.set(k, structuredClone(v)),
        GM_deleteValue: k => storage.delete(k),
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
    Object.assign(temp.main, {
        getSelectedList: key === '$guangya' ? async () => items : () => items,
        getSocialToken: async () => 'mock-social',
        getToken: () => 'mock-token',
        getUUID: () => 'mock-uuid',
        getFileUrl: async (_, index) => ({ index, downloadUrl: link(index) }),
        getFilesUrl: async rows => rows.map((row, i) => ({
            ...row, [key === '$baidu' ? 'dlink' : 'downloadUrl']: link(i)
        }))
    });
    storage.set('baidu_access_token', 'mock-baidu-token');
    base.getStorage = () => ({ token_type: 'Bearer', access_token: 'mock' });
    base.post = async () => ({ code: 0, data: items.map((row, i) => ({ ...row, download_url: link(i) })) });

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
    return { w, $, open, press, calls, replies, items, link, base, config, temp, storage };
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
