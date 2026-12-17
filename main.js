'use strict';

//#region HELPERS
const
    AU =   'ArrowUp',   AD =   'ArrowDown',
    AL =   'ArrowLeft', AR =   'ArrowRight',
    BL = 'BracketLeft', BR = 'BracketRight';
const
    lS_key_cw_w       = 'agartic:cw_w',
    lS_key_cw_h       = 'agartic:cw_h',
    lS_key_last_tool  = 'agartic:last_tool',
    lS_key_hide_butts = 'agartic:hide_butts';
//#endregion

//#region ELEMENTS

const vp            = document.getElementById('viewport');
const cw            = document.getElementById('canvas-wrapper');
const cwf           = document.getElementById('canvas-wrapper-flip');
const canvas_draw   = document.getElementById('canvas-draw');
const canvas_over   = document.getElementById('canvas-over');
const canvas_info   = document.getElementById('canvas-info');
const canvas_laso   = document.getElementById('canvas-laso');
const imgv_wrapper  = document.getElementById('imgv-wrapper');
const imgv_sel      = document.getElementById('imgv_sel');
const hand_tl       = document.getElementById('handle_tl');
const hand_tt       = document.getElementById('handle_tt');
const hand_tr       = document.getElementById('handle_tr');
const hand_rr       = document.getElementById('handle_rr');
const hand_br       = document.getElementById('handle_br');
const hand_bb       = document.getElementById('handle_bb');
const hand_bl       = document.getElementById('handle_bl');
const hand_ll       = document.getElementById('handle_ll');

const panel_main    = document.getElementById('panel-main');
const panel_aux     = document.getElementById('panel-aux');

const butt_zoom_1   = document.getElementById('butt_zoom_1');
const butt_zoom_2   = document.getElementById('butt_zoom_2');
const butt_zoom_in  = document.getElementById('butt_zoom_in');
const butt_zoom_out = document.getElementById('butt_zoom_out');
const butt_cv_px    = document.getElementById('butt_cv_px');
const butt_cv_size  = document.getElementById('butt_cv_size');
const butt_cv_vflip = document.getElementById('butt_cv_vfl');
const butt_cv_hflip = document.getElementById('butt_cv_hfl');

const tool_pick     = document.getElementById('tool_pick');
const tool_drag     = document.getElementById('tool_drag');
const tool_draw     = document.getElementById('tool_draw');
const tool_rect     = document.getElementById('tool_rect');
const tool_laso     = document.getElementById('tool_laso');
const tool_imgv     = document.getElementById('tool_imgv');

const butt_hide     = document.getElementById('butt_hide');
const butt_undo     = document.getElementById('butt_undo');
const butt_redo     = document.getElementById('butt_redo');
const butt_copy     = document.getElementById('butt_copy');
const butt_paste    = document.getElementById('butt_paste');
const butt_import   = document.getElementById('butt_import');
const butt_save     = document.getElementById('butt_save');
const butt_nuke     = document.getElementById('butt_nuke');

const butt_bs_less  = document.getElementById('butt_bs_less');
const butt_bs_more  = document.getElementById('butt_bs_more');
const butt_inv_col  = document.getElementById('butt_inv_color');
const butt_cp_no    = document.getElementById('butt_cp_no');
const butt_cp_ok    = document.getElementById('butt_cp_ok');
const butt_dw_mode  = document.getElementById('butt_dw_mode');
const butt_smooth   = document.getElementById('butt_smooth');
const img_raw       = document.getElementById('img_raw');
const img_smooth    = document.getElementById('img_smooth');

const butt_imgv_ok  = document.getElementById('butt_imgv_ok');
const butt_imgv_no  = document.getElementById('butt_imgv_no');
const butt_imgv_s1  = document.getElementById('butt_imgv_zoom_1');
const butt_imgv_s2  = document.getElementById('butt_imgv_zoom_2');
const butt_imgv_s3  = document.getElementById('butt_imgv_zoom_3');
const butt_imgv_rs  = document.getElementById('butt_imgv_resize');
const butt_imgv_vf  = document.getElementById('butt_imgv_vflip');
const butt_imgv_hf  = document.getElementById('butt_imgv_hflip');
const butt_imgv_rl  = document.getElementById('butt_imgv_rot_l');
const butt_imgv_rr  = document.getElementById('butt_imgv_rot_r');
const butt_imgv_px  = document.getElementById('butt_imgv_px');
const butt_imgv_re  = document.getElementById('butt_imgv_restore');
const butt_imgv_dp  = document.getElementById('butt_imgv_dup');
const butt_imgv_c   = document.getElementById('butt_imgv_m_crop');
const butt_imgv_x   = document.getElementById('butt_imgv_m_drag');

const butt_rect_ct  = document.getElementById('butt_rect_cut');
const butt_rect_cp  = document.getElementById('butt_rect_copy');
const butt_rect_ex  = document.getElementById('butt_rect_ex');
const butt_rect_dp  = document.getElementById('butt_rect_dp');
const butt_rect_no  = document.getElementById('butt_rect_no');
const butt_sel_inv  = document.getElementById('butt_sel_inv');
const butt_sel_del  = document.getElementById('butt_sel_del');
const butt_sel_fil  = document.getElementById('butt_sel_fill');
const butt_laso_add = document.getElementById('butt_laso_add');
const butt_laso_sub = document.getElementById('butt_laso_sub');
const butt_laso_set = document.getElementById('butt_laso_set');
const butt_laso_mov = document.getElementById('butt_laso_mov');
const butt_laso_und = document.getElementById('butt_laso_und');
const butt_laso_red = document.getElementById('butt_laso_red');

const brush_cursor  = document.getElementById('brush_cursor');
const in_thickness  = document.getElementById('input_thickness');
const input_cp_col  = document.getElementById('input_cp_col');
const input_cp_txt  = document.getElementById('input_cp_txt');
const in_imgv_rot   = document.getElementById('input_rotate');

const tips_imgv     = document.getElementById('tips_imgv');
const tips_imgv_2   = document.getElementById('tips_imgv_2');
const tips_rect     = document.getElementById('tips_rect');
const tips_laso     = document.getElementById('tips_laso');
const tips_draw     = document.getElementById('tips_draw');
const tips_draw_m   = document.getElementById('tips_draw_mods');
const tips_bs       = document.getElementById('tips_bs');

const tips_imgv_h1  = document.getElementById('tips_imgv_h1');
const tips_imgv_h2  = document.getElementById('tips_imgv_h2');
const tips_rect_h1  = document.getElementById('tips_rect_h1');
const tips_rect_h2  = document.getElementById('tips_rect_h2');
const tips_rect_h3  = document.getElementById('tips_rect_h3');
const tips_laso_h1  = document.getElementById('tips_laso_h1');
const tips_laso_h2  = document.getElementById('tips_laso_h2');
const tips_laso_h3  = document.getElementById('tips_laso_h3');
const tips_draw_h1  = document.getElementById('tips_draw_h1');
const tips_draw_h2  = document.getElementById('tips_draw_h2');

const inputs_brush  = document.getElementById('inputs_brush');
const inputs_color  = document.getElementById('inputs_color');
const inputs_imgv   = document.getElementById('inputs_imgv');

const file_input    = document.getElementById('file-input');
const drop_overlay  = document.getElementById('drop-overlay');
const error_overlay = document.getElementById('error-overlay');
const error_details = document.getElementById('error-details');
const error_close   = document.getElementById('error-close');
const error_copy    = document.getElementById('error-copy');

//#endregion

//#region ERROR SCREEN

let error_text = '';
let error_visible = false;

function error_to_text(error) {
    if (error instanceof Error)
        return `${error.name}: ${error.message}\n${error.stack}`;
    if (typeof error === 'string')
        return error;
    try   { return JSON.stringify(error, null, 2) || String(error); }
    catch { return String(error); }
}
function show_error(error, source) {
    if (error_visible) {
        error_text += `\n--- ${source} ---\n${error_to_text(error)}`;
    }
    else {
        error_text = error_to_text(error);
        error_visible = true;
        error_overlay.hidden = false;
    }
    error_details.textContent = error_text;
    if (error_close !== document.activeElement)
        error_close.focus();
}
function close_error() {
    error_visible = false;
    error_overlay.hidden = true;
}
function copy_error() {
    navigator.clipboard.writeText(error_text).then();
}
function SETUP_ERROR_SCREEN() {
    error_close.onclick = close_error;
    error_copy .onclick =  copy_error;
    window.addEventListener('error', e => {
        e.preventDefault();
        show_error(e.error || `${e.message}\n${e.filename}:${e.lineno}:${e.colno}`, 'error');
    });
    window.addEventListener('unhandledrejection', e => {
        e.preventDefault();
        show_error(e.reason, 'unhandled rejection');
    });
    window.addEventListener('keydown', e => {
        if (!error_visible) return;
        if      (key_is(e, 'Escape')) bind(e, error_close, close_error);
        else if (key_is(e, 'Tab'   )) bind(e, error_copy,  copy_error);
    });
}

//#endregion

//#region PANEL

const rare_butts = [butt_cv_px, butt_cv_size, butt_cv_vflip, butt_cv_hflip, butt_copy, butt_paste];
let   rare_butts_hidden = false;

function toggle_infrequent_buttons() {
    rare_butts_hidden = !rare_butts_hidden;
    rare_butts.forEach(el => el.classList.toggle('hide'));
    localStorage.setItem(lS_key_hide_butts, rare_butts_hidden ? 'Y' : 'N');
}
function SETUP_PANEL() {
    butt_hide.onclick = toggle_infrequent_buttons;
    document.addEventListener('keydown', e => {
        if (key_is(e, 'Backquote')) bind(e, butt_hide, toggle_infrequent_buttons);
    });
    {
        butt_zoom_1   .title = 'Zoom to 100%';
        butt_zoom_2   .title = 'Maximize canvas';
        butt_zoom_in  .title = 'Zoom in';
        butt_zoom_out .title = 'Zoom out';
        butt_cv_px    .title = 'Change canvas interpolation mode (smooth/sharp)';
        butt_cv_size  .title = 'Change canvas size';
        butt_cv_vflip .title = 'Flip canvas vertically';
        butt_cv_hflip .title = 'Flip canvas horizontally';
        tool_pick     .title = 'Pick color';
        tool_drag     .title = 'Drag canvas';
        tool_draw     .title = 'Draw';
        tool_rect     .title = 'Rect selection';
        tool_laso     .title = 'Laso selection';
        butt_hide     .title = 'Toggle extra buttons';
        butt_undo     .title = 'Undo';
        butt_redo     .title = 'Redo';
        butt_copy     .title = 'Copy canvas';
        butt_paste    .title = 'Paste image';
        butt_import   .title = 'Import image';
        butt_save     .title = 'Save canvas';
        butt_nuke     .title = 'Clear canvas and history';
        butt_bs_less  .title = 'Make it smaller';
        butt_bs_more  .title = 'Make it bigger';
        butt_inv_col  .title = 'Invert color';
        butt_sel_inv  .title = 'Invert color';
        butt_sel_del  .title = 'Delete';
        butt_sel_fil  .title = 'Fill';
        butt_dw_mode  .title = 'Toggle sharpness';
        butt_smooth   .title = 'Toggle smoothing';
        in_thickness  .title = 'Thickness';
        input_cp_col  .title = 'Color';
        input_cp_txt  .title = 'Color (hex/name)';
        butt_imgv_s1  .title = 'Restore original size';
        butt_imgv_s2  .title = 'Stretch image to canvas';
        butt_imgv_s3  .title = 'Stretch CROPPED image to canvas';
        butt_imgv_rs  .title = 'Resize canvas to image';
        butt_imgv_vf  .title = 'Flip image vertically';
        butt_imgv_hf  .title = 'Flip image horizontally';
        butt_imgv_rl  .title = 'Rotate 90° counterclockwise';
        butt_imgv_rr  .title = 'Rotate 90° clockwise';
        butt_imgv_px  .title = 'Change image interpolation mode (smooth/sharp)';
        butt_imgv_re  .title = 'Restore';
        butt_imgv_dp  .title = 'Duplicate (paste & copy in-place)';
        butt_rect_ct  .title = 'Cut selection';
        butt_rect_cp  .title = 'Copy selection';
        butt_rect_ex  .title = 'Extract (cut in-place)';
        butt_rect_dp  .title = 'Duplicate (copy in-place)';
    }
}
function load_prefs() {
    const hide = localStorage.getItem(lS_key_hide_butts);
    if   (hide === "Y") toggle_infrequent_buttons();
}
//#endregion

//#region TOOLS

const tools = [tool_pick, tool_drag, tool_draw, tool_rect, tool_laso, tool_imgv];
const panel_aux_items = Array.from(panel_aux.children);

let tool_active, tool_last;

function load_tool() {
    const tool_id = localStorage.getItem(lS_key_last_tool);
    const tool = tool_id ? document.getElementById(tool_id) : tool_draw;
    if   (tool) tool_activate(tool);
}
function tool_activate(tool) {
    if (tool      === tool_active) return;
    if (tool_imgv === tool_active && imgv) return;

    if      (tool_active === tool_drag) cw_drag_disable();
    else if (tool_active === tool_draw) drawing_disable();
    else if (tool_active === tool_pick) cp_exit();
    else if (tool_active === tool_rect) rect_disable();
    else if (tool_active === tool_laso) laso_disable();

    tools.forEach(x => x.classList.remove('active'));
    tool.classList.add('active');
    tool_last = tool_active;
    tool_active = tool;
    panel_aux_items.forEach(x => x.classList.toggle('hide', !x.classList.contains(tool.id)));

    if      (tool_active === tool_drag) cw_drag_enable();
    else if (tool_active === tool_draw) drawing_enable();
    else if (tool_active === tool_pick) cp_start();
    else if (tool_active === tool_rect) rect_enable();
    else if (tool_active === tool_laso) laso_enable();

    if (tool !== tool_imgv)
        localStorage.setItem(lS_key_last_tool, tool_active.id);
}
function SETUP_TOOLS() {
    panel_main.addEventListener('click', e => {
        const tool = tools.find(x => x.contains(e.target));
        if (tool) tool_activate(tool);
    });
    window.addEventListener('keydown', e => {
        if (imgv || anyInp()) return;
        if      (key_is(e, 'c')) bind(e, tool_pick, () => tool_activate(tool_pick));
        else if (key_is(e, 'e')) bind(e, tool_pick, () => tool_activate(tool_pick)); // I got used to it from prev ver.
        else if (key_is(e, 'x')) bind(e, tool_drag, () => tool_activate(tool_drag));
        else if (key_is(e, 'd')) bind(e, tool_draw, () => tool_activate(tool_draw));
        else if (key_is(e, 'r')) bind(e, tool_rect, () => tool_activate(tool_rect));
        else if (key_is(e, 'q')) bind(e, tool_laso, () => tool_activate(tool_laso));
    });
    setup_yn_toggle(in_thickness, inputs_brush);
    setup_yn_toggle(input_cp_txt, inputs_color, 1);
    setup_yn_toggle(in_imgv_rot,  inputs_imgv);
}
//#endregion

//#region CANVAS GENERAL

let cw_true_w;
let cw_true_h;

let cw_vflip, cw_hflip;

function cw_init_size() {
    const stored_w = localStorage.getItem(lS_key_cw_w);
    const stored_h = localStorage.getItem(lS_key_cw_h);
    cw_true_w = stored_w ? parseInt(stored_w) : 1280;
    cw_true_h = stored_h ? parseInt(stored_h) : 720;
    cw_set_size();
    cw_resize_true_scale();
}
function cw_change_true_size() {
    const input = prompt('Change canvas size:', `${cw_true_w} ${cw_true_h}`);
    if  (!input) return;
    const dims = input.split(' ').filter(Boolean); // ignore empty
    const nw = parseInt(dims[0]);
    const nh = parseInt(dims[1] ?? dims[0]);
    if (nw && nh) {
        const old_w = cw_true_w;
        const old_h = cw_true_h;
        cw_set_size(nw, nh);
        cw_resize_true_scale();
        history_write_canvas_size(old_w, old_h, cw_true_w, cw_true_h);
    }
    else {
        alert(`S-Sorry artist-kun, I... d-don't understand you...

Type in two numbers separated by a whitespace.
Or a single number to make canvas square.`);
        cw_change_true_size();
    }
}
function cw_set_size(w, h) {
    const change = cw_true_w !== w || cw_true_h !== h;
    if  (!change) return;
    if (w && h) {
        cw_true_w = w;
        cw_true_h = h;
        localStorage.setItem(lS_key_cw_w, cw_true_w);
        localStorage.setItem(lS_key_cw_h, cw_true_h);
    }
    cw.style.width  = `${cw_true_w}px`;
    cw.style.height = `${cw_true_h}px`;
    canvas_draw.width  = cw_true_w;
    canvas_draw.height = cw_true_h;
    canvas_over.width  = cw_true_w;
    canvas_over.height = cw_true_h;
    canvas_info.width  = cw_true_w;
    canvas_info.height = cw_true_h;
    canvas_laso.width  = cw_true_w;
    canvas_laso.height = cw_true_h;
    laso_canvas_resize();
}
function cw_flip(v) {
    if (v) cw_vflip = !cw_vflip;
    else   cw_hflip = !cw_hflip;
    const transform = `scale(${(cw_hflip ? -1 : 1)}, ${(cw_vflip ? -1 : 1)})`;
    cwf         .style.transform = transform;
    imgv_wrapper.style.transform = transform;
    if (imgv) {
        placing_image_RENDER();
        imgv_handles_restyle();
    }
}
function getCanvasCursorXY(ignore_flip, e) {
    const client_x = e?.clientX ?? mouse.x;
    const client_y = e?.clientY ?? mouse.y;
    let x = Math.floor((client_x - cw_x) / cw_scale);
    let y = Math.floor((client_y - cw_y) / cw_scale);
    if (!ignore_flip && cw_hflip) x = cw_true_w - x;
    if (!ignore_flip && cw_vflip) y = cw_true_h - y;
    return { x, y };
}
function SETUP_CW() {
    butt_cv_px   .onclick = cw_pixelated_toggle;
    butt_cv_size .onclick = cw_change_true_size;
    butt_cv_vflip.onclick = () => cw_flip(true);
    butt_cv_hflip.onclick = () => cw_flip(false);
    document.addEventListener('keydown', e => {
        if      (key_is(e, 'F1'   )) bind(e, butt_cv_px,    cw_pixelated_toggle);
        else if (key_is(e, 'F1^a' )) bind(e, butt_cv_size,  cw_change_true_size);
        else if (key_is(e,  'w^a' )) bind(e, butt_cv_vflip, () => cw_flip(true));
        else if (key_is(e,  'd^a' )) bind(e, butt_cv_hflip, () => cw_flip(false));
    });
}
//#endregion

//#region CANVAS ZOOM

let cw_x, cw_y, cw_scale = 1;

let cw_pixelated = false;

const MIN_CW_SCALE = 0.05;
const MAX_CW_SCALE = 20;
const CW_ZOOM_FACTOR_DEFAULT = 1.1;
const CW_ZOOM_FACTOR_SHIFT   = 1.35;

function cw_transform() {
    cw.style.transform = `translate(${cw_x}px, ${cw_y}px) scale(${cw_scale})`;
    brush_cursor_RENDER();
    imgv_wrapper.style = `--cw_scale: ${cw_scale}`;
    laso_zoom_update();
}
function cw_resize_true_scale() {
    cw_scale = 1;
    cw_center();
}
function cw_center() {
    cw_x = (vp.clientWidth  - cw_true_w * cw_scale) / 2;
    cw_y = (vp.clientHeight - cw_true_h * cw_scale) / 2;
    cw_transform();
}
function cw_resize_fit_screen() {
    const vw = vp.clientWidth;
    const vh = vp.clientHeight - 2 * (36+12);
    cw_scale = Math.min(vw / cw_true_w, vh / cw_true_h);
    const  gap_y = (vp.clientHeight - vh) / 2;
    cw_y = gap_y + (vh - cw_true_h * cw_scale) / 2;
    cw_x =         (vw - cw_true_w * cw_scale) / 2;
    cw_transform();
}
function cw_zoom(e, out, centered) {
    let factor = e.shiftKey ? CW_ZOOM_FACTOR_SHIFT : CW_ZOOM_FACTOR_DEFAULT;
    if (out) factor = 1 / factor;
    const x = centered ? window.w / 2 : mouse.x;
    const y = centered ? window.h / 2 : mouse.y;
    const cw_true_x = (x - cw_x) / cw_scale;
    const cw_true_y = (y - cw_y) / cw_scale;
    cw_scale = math_clamp(MIN_CW_SCALE, MAX_CW_SCALE, cw_scale * factor);
    cw_x = x - cw_true_x * cw_scale;
    cw_y = y - cw_true_y * cw_scale;
    cw_transform();
}
function cw_pixelated_toggle() {
    cw_pixelated = !cw_pixelated;
    cw.classList.toggle('pixelated', cw_pixelated);
}
function SETUP_CW_ZOOM() {
    setup_horizontal_touch(inputs_brush, (delta_x, e) => {
        delta_x > 0 ? thickness_more(e) : thickness_less(e);
    });
    setup_horizontal_touch(inputs_imgv,  (delta_x, e) => {
        imgv_rotate(delta_x > 0 ? 1 : -1);
    });
    function setup_horizontal_touch(el, change) {
        let previous_x;
        el.addEventListener('pointerdown', e => {
            if (e.pointerType === 'touch') {
                previous_x = e.clientX;
                el.setPointerCapture(e.pointerId);
            }
        });
        el.addEventListener('pointermove', e => {
            if (e.pointerType !== 'touch' || previous_x === undefined) return;
            const delta_x = e.clientX - previous_x;
            if (!delta_x) return;
            previous_x = e.clientX;
            e.preventDefault();
            change(delta_x, e);
        }, { passive: false });
        el.addEventListener('pointerup', e => {
            previous_x = undefined;
            if (el.hasPointerCapture(e.pointerId))
                el.releasePointerCapture(e.pointerId);
        });
        el.addEventListener('pointercancel', () => { previous_x = undefined; });
    }
    vp.addEventListener('wheel', e => {
        e.preventDefault();
        if      (input_active(in_thickness)) { // OFFTOP
            e.deltaY > 0 ? thickness_less(e) : thickness_more(e);
        }
        else if (input_active(in_imgv_rot)) {  // OFFTOP
            const mul1 = e.shiftKey   ?  5 : 1;
            const mul2 = e.deltaY > 0 ? -1 : 1;
            imgv_rotate(mul1 * mul2);
        }
        else if (e.ctrlKey) {
            cw_zoom(e, e.deltaY > 0);
        }
        else {
            cw_x -= e.shiftKey ? e.deltaY : e.deltaX;
            cw_y -= e.shiftKey ? e.deltaX : e.deltaY;
            cw_transform();
        }
    }, { passive: false });
    inputs_brush.addEventListener('wheel', e => {
        e.preventDefault();
        const vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
        const increase = vertical ? e.deltaY > 0 : e.deltaX < 0;
        increase ? thickness_more(e) : thickness_less(e);
    }, { passive: false });
    inputs_imgv.addEventListener('wheel', e => {
        e.preventDefault();
        const vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
        const clockwise = vertical ? e.deltaY > 0 : e.deltaX < 0;
        const mul1 = e.shiftKey ?  5 : 1;
        const mul2 = clockwise  ? -1 : 1;
        imgv_rotate(mul1 * mul2);
    }, { passive: false });
    window.addEventListener('keydown', e => {
        if      (key_is(e, '1^c')) bind(e, butt_zoom_1, cw_resize_true_scale);
        else if (key_is(e, '2^c')) bind(e, butt_zoom_2, cw_resize_fit_screen);
        else if (key_is(e, '+^S')) bind(e, butt_zoom_in,  () => cw_zoom(e, false, true));
        else if (key_is(e, '=^S')) bind(e, butt_zoom_in,  () => cw_zoom(e, false, true));
        else if (key_is(e, '-^S')) bind(e, butt_zoom_out, () => cw_zoom(e, true,  true));
        else if (key_is(e, '_^S')) bind(e, butt_zoom_out, () => cw_zoom(e, true,  true));
    });
    window.addEventListener('resize', () => {
        // keep canvas position relative to center
        cw_x -= (window.w - window.innerWidth)  / 2;
        cw_y -= (window.h - window.innerHeight) / 2;
        cw_transform();
    });
    butt_zoom_1  .onclick = cw_resize_true_scale;
    butt_zoom_2  .onclick = cw_resize_fit_screen;
    butt_zoom_in .onclick = e => cw_zoom(e, false, true);
    butt_zoom_out.onclick = e => cw_zoom(e, true,  true);
}
function SETUP_TOUCH() {
    const touch_points = new Map();
    let pinch_start_distance = 0;
    let pinch_start_scale = 1;
    let pinch_start_x = 0;
    let pinch_start_y = 0;
    let pinch_start_cw_x = 0;
    let pinch_start_cw_y = 0;
    let pinch_render_pending = false;

    function touch_distance() {
        const points = [...touch_points.values()];
        return Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
    }
    function touch_center() {
        const points = [...touch_points.values()];
        return {
            x: (points[0].x + points[1].x) / 2,
            y: (points[0].y + points[1].y) / 2,
        };
    }
    function touch_position(e) {
        const rect = vp.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }
    function pinch_start() {
        const center = touch_center();
        pinch_start_distance = touch_distance();
        pinch_start_scale = cw_scale;
        pinch_start_x = center.x;
        pinch_start_y = center.y;
        pinch_start_cw_x = cw_x;
        pinch_start_cw_y = cw_y;
        touch_gesture_active = true;
        drawing_cancel();
        // rect_cancel_selection();
        cw_drag_stop();
    }
    function pinch_render() {
        pinch_render_pending = false;
        cw_transform();
    }
    function pinch_zoom() {
        if (touch_points.size < 2) return;
        const center = touch_center();
        const distance = touch_distance();
        if (!pinch_start_distance || !distance) return;
        const true_x = (pinch_start_x - pinch_start_cw_x) / pinch_start_scale;
        const true_y = (pinch_start_y - pinch_start_cw_y) / pinch_start_scale;
        cw_scale = math_clamp(MIN_CW_SCALE, MAX_CW_SCALE,
            pinch_start_scale * distance / pinch_start_distance);
        cw_x = center.x - true_x * cw_scale;
        cw_y = center.y - true_y * cw_scale;
        if (!pinch_render_pending) {
            pinch_render_pending = true;
            requestAnimationFrame(pinch_render);
        }
    }
    vp.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'touch') return;
        touch_points.set(e.pointerId, touch_position(e));
        if (touch_points.size === 2) pinch_start();
        if (touch_points.size >=  2) e.preventDefault();
    }, { capture: true });
    vp.addEventListener('pointermove', e => {
        if (e.pointerType !== 'touch' || !touch_points.has(e.pointerId)) return;
        touch_points.set(e.pointerId, touch_position(e));
        if (touch_gesture_active) {
            e.preventDefault();
            pinch_zoom();
        }
    }, { capture: true, passive: false });
    window.addEventListener('pointerup',     touch_end, { capture: true });
    window.addEventListener('pointercancel', touch_end, { capture: true });

    function touch_end(e) {
        if (e.pointerType !== 'touch') return;
        touch_points.delete(e.pointerId);
        if (touch_points.size < 2) {
            touch_gesture_active = false;
            pinch_render_pending = false;
        }
    }
}
//#endregion

//#region CANVAS DRAG

let   cw_draggable = false;
let   cw_dragging  = false;
const cw_dragging_from = {
    mouse_x: 0,
    mouse_y: 0,
    cw_x: 0,
    cw_y: 0,
};

function cw_drag_enable() {
    vp.classList.add('draggable');
    cw_draggable = true;
}
function cw_drag_disable() {
    vp.classList.remove('draggable');
    cw_draggable = false;
    cw_drag_stop();
}
function cw_drag_start() {
    if (cw_draggable && !cw_dragging) {
        cw_dragging = true;
        vp.classList.add('dragging');
        cw_dragging_from.mouse_x = mouse.x;
        cw_dragging_from.mouse_y = mouse.y;
        cw_dragging_from.cw_x = cw_x;
        cw_dragging_from.cw_y = cw_y;
    }
}
function cw_drag() {
    if (cw_draggable && cw_dragging && !touch_gesture_active) {
        cw_x = cw_dragging_from.cw_x + (mouse.x - cw_dragging_from.mouse_x);
        cw_y = cw_dragging_from.cw_y + (mouse.y - cw_dragging_from.mouse_y);
        cw_transform();
    }
}
function cw_drag_stop() {
    if (cw_dragging) {
        cw_dragging = false;
        vp.classList.remove('dragging');
    }
}

function SETUP_CW_DRAG() {
    vp    .addEventListener('pointerdown', e => e.button === 0 && cw_drag_start());
    window.addEventListener('pointermove', cw_drag);
    window.addEventListener('pointerup',   cw_drag_stop);
}
//#endregion

//#region HISTORY

const history_channel = new BroadcastChannel('history_sync');

let history = [], history_len = 0; // history_len is shown history length & index of item to put

async function history_load() {
    history = [];
    history_len = await db_get('state', 'history_len') ?? 0;
    const db = await db_open();
    const tx = db.transaction('history', 'readonly');
    const store = tx.objectStore('history');
    await new Promise((resolve, reject) => {
        const request = store.openCursor();
        request.onerror = reject;
        request.onsuccess = e => {
            const cursor = e.target.result;
            if  (!cursor) return resolve();
            history[cursor.key] = cursor.value;
            cursor.continue();
        };
    });
    history_update_buttons();
    history_draw();
}
function history_draw(increment, size_override) {
    if (increment) { // redo
        return history_apply_item(history[history_len - 1]);
    }
    else { // undo / load
        const preserve_size = !!size_override;
        const i_last_base = history_get_last_snapshot_index();
        const size = size_override ?? history_canvas_size_at(history_len);
        history_apply_canvas_size(size.w, size.h);
        if (i_last_base === undefined) {
            cd_clear();
            return history_replay_range(0, history_len, preserve_size);
        }
        else {
            return history_apply_item(history[i_last_base], preserve_size)
                .then(() => history_replay_range(i_last_base + 1, history_len, preserve_size));
        }
    }
}
function history_canvas_size_at(index) {
    for (let i = index - 1; i >= 0; i--) {
        const item = history[i];
        if   (item?.type === HIS_CANVAS_SIZE) return item;
    }
    const  first_resize = history.find(item => item?.type === HIS_CANVAS_SIZE);
    return first_resize
        ? { w: first_resize.old_w, h: first_resize.old_h }
        : { w: cw_true_w, h: cw_true_h };
}
function history_apply_canvas_size(w, h) {
    const change = cw_true_w !== w || cw_true_h !== h;
    if   (change) cw_set_size(w, h) || cw_center();
}
function history_get_last_visible_of_type(type) {
    for (let i = history_len - 1; i >= 0; i--)
        if (history[i].type === type) return history[i];
}
function history_is_snapshot(item) {
    return item.type === HIS_IMAGE || item.type === HIS_CANVAS_SIZE;
}
function history_get_last_snapshot_index() {
    for (let i = history_len - 1; i >= 0; i--)
        if (history_is_snapshot(history[i]))
            return i;
}
function history_apply_item(item, preserve_size = false) {
    if (item.type === HIS_CANVAS_SIZE && !preserve_size)
        history_apply_canvas_size(item.w, item.h);
    if (history_is_snapshot(item))
        return cd_apply_history_img(item.data);
    cd_apply_history_non_image(item);
}
async function history_replay_range(offset, end, preserve_size = false) {
    for (let i = offset; i < end; i++)
        await history_apply_item(history[i], preserve_size);
}
function history_write_canvas_size(old_w, old_h, w, h) {
    if (old_w === w && old_h === h) return;
    history_draw(false, { w, h }).then(() => {
        canvas_draw.toBlob(data => {
            history_write({
                type: HIS_CANVAS_SIZE,
                old_w, old_h, w, h, data,
            });
        }, 'image/webp', 0.95);
    });
}
async function history_write(item) {
    if (history.length > history_len) await history_discard_pending();
    const id = history.length = history_len;
    history[id] = item;
    history_len++;
    history_update_buttons();
    await db_set('history', id, item);
    await db_set('state', 'history_len', history_len);
    history_channel.postMessage({ type: 'append', id });
}
async function history_discard_pending() {
    console.log('Timeline has been switched.');
    const db = await db_open();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('history', 'readwrite');
        const store = tx.objectStore('history');
        const request = store.delete(IDBKeyRange.lowerBound(history_len));
        request.onerror = () => reject(request.error);
        tx.oncomplete = () => resolve();
        tx.onerror    = () => reject(tx.error);
    });
}
async function history_undo() {
    if (imgv) return placing_image_exit();
    if (history_len) {
        history_len--;
        await history_move();
    }
}
async function history_redo() {
    if (history_len < history.length) {
        history_len++;
        await history_move(true);
    }
}
function history_update_buttons() {
    butt_undo.classList.toggle('off', history_len === 0);
    butt_redo.classList.toggle('off', history_len >= history.length);
}
async function history_move(forward) {
    history_draw(forward);
    history_update_buttons();
    await db_set('state', 'history_len', history_len);
    history_channel.postMessage({ type: 'cursor', value: history_len, });
}
async function history_clear() {
    if (confirm('😳 NUKE THE WHOLE THING!?')) {
        history = [];
        history_len = 0;
        history_update_buttons();
        cd_clear();
        const db = await db_open();
        {
            const tx = db.transaction(['state', 'history'], 'readwrite');
            tx.objectStore('state').put(0, 'history_len');
            tx.objectStore('history').clear();
        }
        history_channel.postMessage({ type: 'clear' });
    }
}
function SETUP_HISTORY_SYNC() {
    history_channel.onmessage = async (e) => {
        const    message = e.data;
        if      (message.type === 'append') {
            history[message.id] = await db_get('history', message.id);
            history_len = message.id + 1;
            history_draw(true);
            history_update_buttons();
        }
        else if (message.type === 'cursor') {
            history_len = message.value;
            history_draw();
            history_update_buttons();
        }
        else if (message.type === 'clear') {
            history = [];
            history_len = 0;
            history_update_buttons();
            cd_clear();
        }
    };
}
function SETUP_HISTORY_CTL() {
    history_update_buttons();
    butt_undo.onclick = history_undo;
    butt_redo.onclick = history_redo;
    butt_nuke.onclick = history_clear;
    document.addEventListener('keydown', function (e) {
        if (anyInp()) return;
        if      (key_is(e, 'y^c' )) bind(e, butt_redo, history_redo);
        else if (key_is(e, 'z^cs')) bind(e, butt_redo, history_redo);
        else if (key_is(e, 'z^c' )) bind(e, butt_undo, history_undo);
        if      (rect?.selected || laso?.selected || !imgv?.in_crop_mode) return;
        if      (key_is(e, 'd^c' )) bind(e, butt_nuke, history_clear);
    });
}
//#endregion

//#region DRAWING

const HIS_BRUSH = 0, HIS_IMAGE = 1, HIS_PENCIL = 2, HIS_RECT = 3, HIS_CANVAS_SIZE = 4; // HIS = HISTORY
const drawing_modes = [HIS_BRUSH, HIS_PENCIL];
const LOCK_X = 1, LOCK_Y = 2;
const cd_ctx = canvas_draw.getContext('2d');

let drawing_enabled = false;
let drawing = null;
let color = 'black';
let thickness = 2;
let thickness_temp;
let brush_cursor_hide_timeout;
let drawing_mode_i = 0;
let drawing_mode = drawing_modes[drawing_mode_i];
let drawing_smooth = true;

function drawing_enable() {
    brush_cursor.classList.add('drawing');
    canvas_draw.classList.add('drawing');
    tips_draw.classList.remove('hide');
    tips_draw_m.classList.remove('hide');
    tips_draw_h1.classList.add('on');
    tips_draw_h2.classList.remove('on');
    drawing_enabled = true;
}
function drawing_disable() {
    brush_cursor.classList.remove('drawing');
    canvas_draw.classList.remove('drawing');
    tips_draw.classList.add('hide');
    tips_draw_m.classList.add('hide');
    drawing_enabled = false;
    drawing_stop();
}
function drawing_start() {
    if (drawing_enabled && !drawing && !touch_gesture_active) {
        drawing = {
            pen: { color, size: thickness, smooth: drawing_smooth },
            path: [],
        };
        drawing.path.push(getCanvasCursorXY());
        drawing_RENDER_temp();
        butt_dw_mode.classList.add('off');
        tips_draw_h1.classList.remove('on');
        tips_draw_h2.classList.add('on');
    }
}
function drawing_cancel() {
    if (!drawing) return;
    co_ctx.clearRect(0, 0, cw_true_w, cw_true_h);
    drawing = null;
    butt_dw_mode.classList.remove('off');
    tips_draw_h1.classList.add('on');
    tips_draw_h2.classList.remove('on');
}
function drawing_draw(e) {
    if (drawing_enabled && drawing && !touch_gesture_active) {
        const p = getCanvasCursorXY();
        if (e.shiftKey || e.ctrlKey) { // draw along axis
            // shift - lock axis on start
            // ctrl  - pick axis each segment
            const pp = drawing.path.at(-1); // prev point
            const steep = e.shiftKey && drawing.lock
                ? drawing.lock === LOCK_Y
                : Math.abs(p.y - pp.y) > Math.abs(p.x - pp.x);
            if   (steep) p.x = pp.x;
            else         p.y = pp.y;
            if (e.shiftKey) drawing.lock = steep ? LOCK_Y : LOCK_X;
        }
        else
            drawing.lock = null;
        drawing.path.push(p);
        drawing_RENDER_temp();
    }
}
function drawing_stop(e) {    
    if (drawing) {
        e ??= {};
        if (drawing.path.length === 1) {
            if (e.shiftKey) { // draw line from prev path last point
                const item  = history_get_last_visible_of_type(drawing_mode);
                const point = item?.path?.at(-1);
                drawing.path.unshift(point);
            }
        }
        else if (e.altKey) { // close path
            const pc = drawing.path[0]; // point close
            if (e.shiftKey || e.ctrlKey) { // draw along axis ? use 2 axis aligned segments
                const p1 = drawing.path.at(-1);
                const p2 = drawing.path.at(-2); // last 2 points
                const steep = Math.abs(p2.y - p1.y) > Math.abs(p2.x - p1.x);
                const pm = steep
                    ? new Vek2(p1.x, pc.y)
                    : new Vek2(pc.x, p1.y); // mid-point
                drawing.path.push(pm);
                drawing.path.push(pc);
            }
            else
                drawing.path.push(pc);
        }
        co_ctx.clearRect(0, 0, cw_true_w, cw_true_h);
        drawing_RENDER(drawing.path, drawing.pen, drawing_mode, cd_ctx);
        history_write({ type: drawing_mode, pen: drawing.pen, path: drawing.path });
        drawing = null;
        butt_dw_mode.classList.remove('off');
        tips_draw_h1.classList.add('on');
        tips_draw_h2.classList.remove('on');
    }
}

function drawing_RENDER_temp() {
    co_ctx.clearRect(0, 0, cw_true_w, cw_true_h);
    drawing_RENDER(drawing.path, drawing.pen, drawing_mode, co_ctx);
}
function drawing_RENDER(path, pen, type, ctx) {
    if (path.length === 1) {
        const { x, y } = path[0];
        if (type === HIS_PENCIL) {
            ctx.fillStyle = pen.color;
            const o1 = pen.size % 2 === 1 ? 0.5 : 0;
            const o  = pen.size / 2 + o1;
            ctx.fillRect(x - o, y - o, pen.size, pen.size);
        }
        else {
            ctx.fillStyle = pen.color;
            ctx.beginPath();
            ctx.arc(x, y, pen.size / 2, 0, 2 * Math.PI);
            ctx.fill();
        }
    }
    else { // path.length > 1
        if (type === HIS_PENCIL) {
            const o1 = pen.size % 2 === 1 ? 0.5 : 0;
            const o  = pen.size / 2 + o1;
            const points = new Set(); // because they repeat, ok?
            if (pen.smooth) {
                const p0 = path[0];
                const p1 = path[1];
                const pk = path.at(-2);
                const pl = path.at(-1);
                const m1 = vek2_mid_point(p0, p1);
                const ml = vek2_mid_point(pk, pl);
                vek2_round(m1);
                vek2_round(ml);
                const closed = p0.x === pl.x && p0.y === pl.y;
                if   (closed) {
                    const len = path.length;
                    path.push(path[0]);
                    path.push(path[1]);
                    pencil_connect_mid_points_smoothly(len + 1); // b: 1..l   abc: 0..l+1 (add 2 points)
                    path.length = len;
                }
                else { // !closed // typical case
                    pencil_stroke(p0, m1);
                    pencil_connect_mid_points_smoothly(path.length - 1); // b: 1..l-2 abc: 0..l-1
                    pencil_stroke(ml, pl);
                }

                function pencil_connect_mid_points_smoothly(len) {
                    for (let i = 1; i < len; i++) {
                        const pa = path[i - 1];
                        const pb = path[i    ];
                        const pc = path[i + 1];
                        const mb = vek2_mid_point(pa, pb);
                        const mc = vek2_mid_point(pb, pc);
                        const d1 = vek2_distance_square(mb, pb);
                        const d2 = vek2_distance_square(pb, mc);
                        const n = (d1 > d2 ? d1 : d2) * 2; // oversampling because otherwize the stroke is ragged
                        const inv_n = 1 / n;
                        for (let j = 0; j <= n; j++) {
                            const t = j * inv_n;
                            const c1 = vek2_lerp(mb, pb, t);
                            const c2 = vek2_lerp(pb, mc, t);
                            const c3 = vek2_lerp(c1, c2, t); // todo optimize - rm function calls and object creation
                            vek2_round(c3);
                            points.add((c3.x << 16) | c3.y);
                            // I assume you won't make 65k px tall canvas))
                        }
                    }
                }
            }
            else { // !pen.smooth
                for (let i = 1; i < path.length; i++) {
                    const p1 = path[i - 1];
                    const p2 = path[i];
                    pencil_stroke(p1, p2);
                }
            }
            ctx.fillStyle = pen.color;
            ctx.beginPath();
            for (const point of points) {
                const x = point >> 16;
                const y = point & 0xFFFF;
                ctx.rect(x - o, y - o, pen.size, pen.size);
            }
            ctx.fill();

            function pencil_stroke(p1, p2) {
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const steep = Math.abs(dy / dx) > 1; // vertical > horizontal
                //    steep ? flip axes so one with longer range becomes x
                const a1 = steep ? p1.y : p1.x;
                const a2 = steep ? p2.y : p2.x; // a -   arg axis (like x)
                const b1 = steep ? p1.x : p1.y;
                const b2 = steep ? p2.x : p2.y; // b - value axis (like y)
                const k  = steep ? dx / dy : dy / dx; // slope
                const c  = b1 - k * a1 // b-intercept
                const step = a1 < a2 ? 1 : -1;
                for (let a = a1; a !== a2; a += step) {
                    const b = Math.round(k * a + c);
                    const x = steep ? b : a;
                    const y = steep ? a : b; // restore axes
                    points.add((x << 16) | y);
                }
            }
        }
        else { // type === HIS_BRUSH
            const p0 = path[0];
            const pl = path.at(-1);
            ctx.globalCompositeOperation = 'source-over';
            ctx.lineJoin = ctx.lineCap = 'round';
            ctx.strokeStyle = pen.color;
            ctx.lineWidth   = pen.size;
            ctx.setLineDash([0]); // firefox - ensure round lineJoins by forcing software rendering
            ctx.beginPath();
            if (pen.smooth) {
                const p1 = path[1];
                const m1 = vek2_mid_point(p0, p1);
                const closed = p0.x === pl.x && p0.y === pl.y;
                if   (closed) {
                    ctx.moveTo(m1.x, m1.y);
                    brush_connect_mid_points_smoothly();
                    ctx.quadraticCurveTo(p0.x, p0.y, m1.x, m1.y);
                }
                else { // !closed // typical case
                    ctx.moveTo(p0.x, p0.y);
                    ctx.lineTo(m1.x, m1.y);
                    brush_connect_mid_points_smoothly();
                    ctx.lineTo(pl.x, pl.y);
                }

                function brush_connect_mid_points_smoothly() {
                    for (let i = 2; i < path.length; i++) {
                        const pa = path[i - 1];
                        const pb = path[i];
                        const mp = vek2_mid_point(pa, pb);
                        ctx.quadraticCurveTo(pa.x, pa.y, mp.x, mp.y);
                    }
                }
            }
            else { // !pen.smooth
                ctx.moveTo(p0.x, p0.y);
                for (let i = 1; i < path.length; i++) {
                    const p = path[i];
                    ctx.lineTo(p.x, p.y);
                }
            }
            ctx.stroke();
        }
        // ctx.fillStyle = 'red'; // DEBUG - show actual path points
        // for (let i = 0; i < path.length; i++) ctx.fillRect(path[i].x, path[i].y, 1, 1);
    }
}

function cd_clear() {
    cd_ctx.fillStyle = 'white';
    cd_ctx.fillRect(0, 0, canvas_draw.width, canvas_draw.height);
}
function cd_draw_pasted_image(e, paste_another_img) {
    imgv_draw_image(cd_ctx);
    if (!paste_another_img) placing_image_exit();

    canvas_draw.toBlob((blob) => {
        history_write({ type: HIS_IMAGE, data: blob });
    }, 'image/webp', 0.95);
}
function cd_apply_history_pen(pen, path, type) {
    drawing_RENDER(path, pen, type, cd_ctx);
}
function cd_apply_history_img(data) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = data instanceof Blob
            ? URL.createObjectURL(data)
            : data; // base64, legacy v1 support
    }).then(img => {
        if (img.width < cw_true_w || img.height < cw_true_h) cd_clear();
        cd_ctx.drawImage(img, 0, 0);
    });
}
function cd_apply_history_non_image(item) {
    if (item.type === HIS_RECT)
        cd_apply_history_rect(item.rect, item.color);
    else
        cd_apply_history_pen(item.pen, item.path, item.type);
}
function cd_apply_history_rect(rect, color) {
    cd_ctx.fillStyle = color;
    cd_ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
}
function cd_fill_rect(rect, color) {
    cd_apply_history_rect(rect, color);
    history_write({ type: HIS_RECT, rect, color });
}

function set_thickness(value, preview = true) {
    thickness = math_clamp(1, 999, value);
    in_thickness.value = thickness;
    if (preview && navigator.maxTouchPoints > 0) // is mobile -> show size preview
    {
        brush_cursor.classList.add('temp-display');
        mouse.x = window.innerWidth  / 2;
        mouse.y = window.innerHeight / 2;
        clearTimeout(brush_cursor_hide_timeout);
        brush_cursor_hide_timeout = setTimeout(() => brush_cursor.classList.remove('temp-display'), 300);
    }
    if (brush_cursor.style.display !== 'none')
        brush_cursor_RENDER();
}
function thickness_less(e) { set_thickness(e.shiftKey ? Math.floor(thickness / 1.5) : thickness - 1); }
function thickness_more(e) { set_thickness(e.shiftKey ? Math.ceil (thickness * 1.5) : thickness + 1); }
function brush_cursor_RENDER() {
    const cc = getCanvasCursorXY(true);
    const style  = brush_cursor.style;
    const offset = drawing_mode === HIS_PENCIL && thickness % 2 === 1 ? 0.5 : 0;
    style.width  = `${Math.round(thickness * cw_scale)}px`;
    style.height = `${Math.round(thickness * cw_scale)}px`;
    style.left = `${Math.round(cw_x + cc.x * cw_scale - offset * cw_scale)}px`;
    style.top  = `${Math.round(cw_y + cc.y * cw_scale - offset * cw_scale)}px`;
    brush_cursor.style.borderColor = brush_cursor_get_color();
}
function brush_cursor_get_color() {
    const { x, y } = getCanvasCursorXY();
    if (thickness >= 10) {
        const o = 0.5 * thickness * 0.7071067811865476;
        const r = 0.5 * thickness;
        const d = thickness + 1;
        const data = cd_ctx.getImageData(x - r, y - r, d, d).data;
        const points = [
            [x + o, y + o],
            [x + o, y - o],
            [x - o, y + o],
            [x - o, y - o],
            [x, y + r],
            [x, y - r],
            [x + r, y],
            [x - r, y],
        ];
        const c = points.map(([px, py]) => {
            const ix = Math.floor(px - x + r);
            const iy = Math.floor(py - y + r);
            const i = (iy * d + ix) * 4;
            return data[i + 3] === 0
                ? 255
                : 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        });
        const min = Math.min(...c);
        const max = Math.max(...c);
        const avg = c.reduce((acc, val) => acc + val, 0) / c.length;
        const v = 255 - avg;
        const  range = max - min;
        return range > 160 ? `rgb(${v},${v},${v})` : avg < 127 ? 'white' : 'black';
    }
    else {
        const [r, g, b, a] = cd_ctx.getImageData(x, y, 1, 1).data;
        const  c = a > 0 ? 0.2126 * r + 0.7152 * g + 0.0722 * b : 255;
        return c < 120 ? 'white' : 'black';
    }
}
function drawing_roll_drawing_mode() {
    if (!drawing) {
        drawing_mode_i = (drawing_mode_i + 1) % drawing_modes.length;
        drawing_mode = drawing_modes[drawing_mode_i];
        const shape = butt_dw_mode.getElementsByTagName('div')[0];
        const pencil = drawing_mode === HIS_PENCIL;
        brush_cursor.style.borderRadius = pencil ? '0' : '50%';
        shape.classList.toggle('round', !pencil);
        if (tool_active === tool_laso && laso)
            laso_rebuild_mask();
    }
}
function drawing_toggle_smoothing() {
    drawing_smooth = !drawing_smooth;
    img_raw   .classList.toggle('hide',  drawing_smooth);
    img_smooth.classList.toggle('hide', !drawing_smooth);
}
function SETUP_DRAWING() {
    butt_bs_less.onclick = thickness_less;
    butt_bs_more.onclick = thickness_more;
    butt_dw_mode.onclick = drawing_roll_drawing_mode;
    butt_smooth .onclick = drawing_toggle_smoothing;
    canvas_draw.addEventListener('pointerdown', drawing_start);
    document.addEventListener('pointermove',    drawing_draw);
    document.addEventListener('pointerup',      drawing_stop);
    document.addEventListener('pointercancel',  drawing_stop);
    document.addEventListener('keydown', e => {
        if (anyInp()) return;
        if (!drawing_enabled && tool_active !== tool_laso) return;
        if      (key_is(e, 's^a')) bind(e, butt_smooth,  drawing_toggle_smoothing);
        else if (key_is(e, 'z'  )) bind(e, butt_dw_mode, drawing_roll_drawing_mode);
        else if (!drawing_enabled) return;
        if      (key_is(e, 'w^S')) bind(e, butt_bs_more, () => thickness_more(e));
        else if (key_is(e, 's^S')) bind(e, butt_bs_less, () => thickness_less(e));
        else if (key_is(e, 'z^s')) fx_click(inputs_brush, 0) || in_thickness.focus() || e.preventDefault();
    });
    in_thickness.addEventListener('focus', () => {
        thickness_temp = thickness;
        tips_bs.classList.remove('hide');
        tips_draw.classList.add('move');
    });
    in_thickness.addEventListener('blur', () => {
        tips_bs.classList.add('hide');
        tips_draw.classList.remove('move');
    });
    in_thickness.addEventListener('input', () => set_thickness(in_thickness.value));
    in_thickness.addEventListener('change', () => {
        set_thickness(in_thickness.value);
        in_thickness.blur();
    });
    inputs_brush.addEventListener('submit', e => {
        e.preventDefault();
        set_thickness(in_thickness.value);
        in_thickness.blur();
    });
    in_thickness.addEventListener('keydown', e => {
        if (key_is(e, 'Tab') || key_is(e, 'Enter')) {
            fx_click(inputs_brush, 2);
            set_thickness(in_thickness.value);
        }
        else if (key_is(e, 'Escape')) {
            fx_click(inputs_brush, 1);
            set_thickness(thickness_temp);
        }
        else return;
        // leave input field
        in_thickness.blur();
        e.preventDefault();
    });
}
function SETUP_BRUSH_CURSOR() {
    canvas_draw.addEventListener('pointerenter', () => {
        brush_cursor.classList.add('on-canvas');
        brush_cursor_RENDER();
    });
    canvas_draw.addEventListener('pointerleave', () => {
        brush_cursor.classList.remove('on-canvas');
    });
    canvas_draw.addEventListener('pointermove', () => {
        brush_cursor_RENDER();
    });
}
//#endregion

//#region IMAGE SAVE
function cd_save_image() {
    canvas_draw.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `agartic-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }, 'image/png');
}
function SETUP_IMAGE_SAVE() {
    butt_save.onclick = cd_save_image;
    document.addEventListener('keydown', e => {
        if (key_is(e, 's^c')) bind(e, butt_save, cd_save_image);
    });
}
//#endregion

//#region IMAGE COPY
function cd_copy_canvas_to_clipboard(canvas, fx_class) {
    if (!navigator.clipboard || !window.ClipboardItem) {
        temp_fx(cw, 'no-clipboard', 500);
        return;
    }
    const blob = new Promise((resolve) => {
        canvas.toBlob(blob => resolve(blob), 'image/png');
    });
    const item = new ClipboardItem({ 'image/png': blob });
    return navigator.clipboard.write([item])
        .then(() => temp_fx(cw, fx_class, 500));
}
function cd_copy_to_clipboard() {
    cd_copy_canvas_to_clipboard(canvas_draw, 'fx-copied');
}
function SETUP_IMAGE_COPY() {
    butt_copy.onclick = cd_copy_to_clipboard;
    document.addEventListener('copy', () => {
        if (!rect && !laso?.selected && !laso?.drawing && !anySel())
            fx_click(butt_copy) || cd_copy_to_clipboard();
    });
}
//#endregion

//#region IMAGE PASTE
function image_paste__kbd(e) {
    const items = Array.from(e.clipboardData?.items);
    const item  = items.find(i => i.type.startsWith('image'));
    if   (item) image_paste(item.getAsFile());
}
function image_paste__button() {
    navigator.clipboard.read().then(items => {
        const item  = items.find(i => i.types.some(t => t.startsWith('image')));
        if   (item) {
            const type = item.types.find(t => t.startsWith('image'));
            item.getType(type).then(blob => image_paste(blob));
        }
    });
}
function image_paste(blob) {
    if (imgv) cd_draw_pasted_image(null, true);

    const url = URL.createObjectURL(blob);
    image_init(url);
}
function image_read_input(file) {
    if (imgv) cd_draw_pasted_image(null, true);

    const reader = new FileReader();
    reader.onload = () => {
        const url = reader.result;
        image_init(url);
    };
    reader.readAsDataURL(file);
}
function image_init(url, after_start) {
    const img = new Image();
    img.onload = () => {
        placing_image_start(img);
        after_start?.();
        URL.revokeObjectURL(url);
    };
    img.src = url;
}

let image_input_drag_counter = 0;

function image_input_update() {
    const b = image_input_drag_counter > 0;
    if  (!b)  image_input_drag_counter = 0;
    drop_overlay.classList.toggle('active', b);
}
function SETUP_IMAGE_PASTE() {
    butt_paste  .onclick = image_paste__button;
    butt_import .onclick = () => file_input.click();
    file_input  .onchange = () => {
        const file = file_input.files?.[0];
        file_input.value = '';
        if (file?.type.startsWith('image/'))
            image_read_input(file);
    };
    butt_imgv_ok.onclick = cd_draw_pasted_image;
    butt_imgv_no.onclick = placing_image_exit;
    document.addEventListener('paste', function (e) {
        if (!anyInp()) fx_click(butt_paste) || image_paste__kbd(e);
    });
    document.addEventListener('keydown', e => {
        if (anySel()) return;
        if          (key_is(e, 'f^c'   )) bind(e, butt_import, () => file_input.click());
        if (imgv) {
            if      (key_is(e, 'Enter' )) cd_draw_pasted_image();
            else if (key_is(e, 'Tab'   )) cd_draw_pasted_image();
            else if (key_is(e, 'Space' )) cd_draw_pasted_image();
            else if (key_is(e, 'Escape')) placing_image_exit();
        }
    });
    document.addEventListener('dragenter', () => {
        image_input_drag_counter++;
        image_input_update();
    });
    document.addEventListener('dragleave', () => {
        image_input_drag_counter--;
        image_input_update();
    });
    document.addEventListener('drop', e => {
        image_input_drag_counter = 0;
        image_input_update();
        const file = e.dataTransfer.files?.[0];
        if   (file?.type.startsWith('image/'))
            image_read_input(file);
    });
}
//#endregion

//#region PLACING IMAGE

const MIN_IMG_SIZE = 10;

const co_ctx = canvas_over.getContext('2d');

let imgv = null;
let imgv_pixelated = false;
let imgv_rot_value_prev = 0;

function placing_image_start(img) {
    imgv = {
        img: img,
        og:   new Size      (img.width, img.height),
        curr: new Rekt(0, 0, img.width, img.height),
        crop: new Rekt(0, 0, 1, 1),
        /* drag start snapshot - cursor on image */ drag_ci:   new Vek2(),
        /* drag start snapshot - crop */            drag_crop: new Rekt(),
        hflip: false,
        vflip: false,
        rotate: 0,
        in_crop_mode: false,
        grabbed_handle: null,
        is_dragging: false,
        is_resizing: false,
        /*  shift */ mod_keep_ratio:     false,
        /*   ctrl */ mod_drag_by_handle: false,
        /*    alt */ mod_drag_canvas:    false,
        /*    alt */ mod_resize_centered: () => imgv.mod_drag_canvas,
        crop_real_ratio: () => { // + L + XXL + you're sus
          return (imgv.og.w * imgv.crop.w)
               / (imgv.og.h * imgv.crop.h);
        },
        // selection frame on image, px
        crop_real_i: () => {
            const x = imgv.crop.x * imgv.curr.w;
            const y = imgv.crop.y * imgv.curr.h;
            const w = imgv.crop.w * imgv.curr.w;
            const h = imgv.crop.h * imgv.curr.h;
            return new Rekt(x, y, w, h);
        },
        // selection frame on canvas, px
        crop_real_c: () => {
            const { x, y, w, h } = imgv.crop_real_i();
            const ox = x + imgv.curr.x;
            const oy = y + imgv.curr.y; // offset xy
            return new Rekt(ox, oy, w, h);
        },
        // center of selection frame, px
        pivot_point: () => {
            const { x, y, w, h } = imgv.crop_real_c();
            const cx = x + w / 2;
            const cy = y + h / 2; // center xy
            return new Vek2(cx, cy);
        },
    };
    tool_activate(tool_imgv);
    placing_image_RENDER();
    imgv_handles_restyle();
    imgv_enter_drag_mode();
    in_imgv_rot.value = 0;
    tips_imgv   .classList.remove('hide');
    tips_imgv_2 .classList.remove('hide');
    imgv_wrapper.classList.remove('hide');
    vp.classList.add('img-draggable');
    tips_imgv_h1.classList.remove('on');
    tips_imgv_h2.classList.remove('on');
    imgv_sel.style.transform = '';
}
function placing_image_exit() {
    imgv = null;
    imgv_sel.style.transform = '';
    fx_click(tool_last);
    tool_activate(tool_last);
    tips_imgv   .classList.add('hide');
    tips_imgv_2 .classList.add('hide');
    imgv_wrapper.classList.add('hide');
    vp.classList.remove('img-draggable');
    vp.classList.remove('img-dragging');
    co_ctx.clearRect(0, 0, canvas_over.width, canvas_over.height);
}
function placing_image_RENDER() {
    co_ctx.clearRect(0, 0, canvas_over.width, canvas_over.height);
    imgv_draw_image(co_ctx);
    const { x, y, w, h } = imgv.crop_real_c();
    imgv_sel.style.left   = `${x}px`;
    imgv_sel.style.top    = `${y}px`;
    imgv_sel.style.width  = `${w}px`;
    imgv_sel.style.height = `${h}px`;
    if (debug_points.length) {
        ci_ctx.clearRect(0, 0, canvas_over.width, canvas_over.height);
        if (DEBUG) {
            debug_points.forEach(x => debug_point_at(x.p, x.color));
        }
    }
}
function imgv_draw_image(ctx_2D) {
    const { hflip, vflip, rotate } = imgv;
    if (vflip || hflip || rotate) {
        const pp = imgv.pivot_point();
        const sx = hflip ? -1 : 1;
        const sy = vflip ? -1 : 1;
        const rad = math_rad_from_deg(rotate);
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        ctx_2D.setTransform(
            cos *  sx,
            sin *  sx,
            sin * -sy, // bau 😭😂👌💔
            cos *  sy,
            pp.x - (cos * sx) * pp.x - (sin * -sy) * pp.y,
            pp.y - (sin * sx) * pp.x - (cos *  sy) * pp.y
        );
        imgv_draw_image_internal(ctx_2D);
        ctx_2D.setTransform(1, 0, 0, 1, 0, 0);
        // ^ abcd - linear transformation, ef - translation
    }
    else
        imgv_draw_image_internal(ctx_2D);
}
function imgv_draw_image_internal(ctx_2D) {
    const { img, og, crop } = imgv;
    const c = imgv.crop_real_c();
    ctx_2D.drawImage(
        img,
        og.w * crop.x,
        og.h * crop.y,
        og.w * crop.w,
        og.h * crop.h,
        c.x,
        c.y,
        c.w,
        c.h,
    );
}

function imgv_interaction_start(e) {
    if (imgv && !touch_gesture_active) {
        if (imgv.grabbed_handle = e.target.closest('.handle')) {
            imgv.is_resizing = true;
            vp.dataset.cursor = imgv.grabbed_handle.dataset.cursor;
            tips_imgv_h2.classList.add('on');
        }
        else if (imgv.mod_drag_canvas) {
            cw_drag_enable();
            cw_drag_start();
        }
        else { // image drag
            imgv.is_dragging = true;
            vp.classList.add('img-dragging');
            tips_imgv_h1.classList.add('on');
            imgv_save_drag_snapshots(e);
        }
    }
}
function imgv_interaction_stop() {
    if (imgv) {
        imgv.is_dragging = false;
        imgv.is_resizing = false;
        imgv.grabbed_handle = null;
        vp.classList.remove('img-dragging');
        vp.dataset.cursor = '';
        tips_imgv_h1.classList.remove('on');
        tips_imgv_h2.classList.remove('on');
        if (imgv.mod_drag_canvas)
            cw_drag_disable();
    }
}
function imgv_interaction_apply_mods(e) {
    if (imgv) {
        if (!imgv.mod_keep_ratio && e.shiftKey) {
            // ~
        }
        else if (imgv.mod_keep_ratio && !e.shiftKey) {
            // ~
        }
        if (!imgv.mod_drag_by_handle && e.ctrlKey) {
            if (imgv.is_resizing || imgv.is_dragging && imgv.in_crop_mode) {
                imgv_save_drag_snapshots();
            }
        }
        else if (imgv.mod_drag_by_handle && !e.ctrlKey) {
            if (imgv.is_dragging && imgv.in_crop_mode) {
                imgv_save_drag_snapshots();
            }
        }
        if (!imgv.mod_drag_canvas && e.altKey) {
            if (imgv.is_dragging) cw_drag_enable() || cw_drag_start();
        }
        else if (imgv.mod_drag_canvas && !e.altKey) {
            if (cw_draggable) cw_drag_disable();
            e.preventDefault(); // firefox menu bar
        }
        imgv.mod_keep_ratio     = e.shiftKey;
        imgv.mod_drag_by_handle = e. ctrlKey;
        imgv.mod_drag_canvas    = e.  altKey;
        imgv_interact();
    }
}
function imgv_save_drag_snapshots(e) {
    const cc = getCanvasCursorXY(false, e);
    imgv.drag_ci.x = cc.x - imgv.curr.x;
    imgv.drag_ci.y = cc.y - imgv.curr.y;
    imgv.drag_crop.x = imgv.crop.x;
    imgv.drag_crop.y = imgv.crop.y;
    imgv.drag_crop.w = imgv.crop.w;
    imgv.drag_crop.h = imgv.crop.h;
}

function imgv_interact() {
    if (imgv && !touch_gesture_active) {
        if (imgv.is_dragging && imgv.mod_drag_canvas)
            return cw_drag();
        const render = imgv.in_crop_mode
            ? imgv_interact_crop_mode()
            : imgv_interact_move_mode();
        if (render) placing_image_RENDER();
    }
}
function imgv_interact_move_mode() { // IMAGE
    let cc = getCanvasCursorXY();
    if (imgv.is_dragging) {
        imgv_interact_drag_image(cc);
        return true;
    }
    else if (imgv.is_resizing) {
        if (imgv.mod_drag_by_handle) {
            imgv_interact_drag_image(cc);
        }
        const { x, y, w, h } = imgv.crop_real_c();
        if (imgv.rotate) {
            const rad = math_rad_from_deg(imgv.rotate);
            debug_points.length = 0;
            const pp = imgv.pivot_point();
            const { lh, th, vh, hh } = imgv_AnalyzeHandle();
            let oc = imgv_OppositeCornerXY(x, y, w, h, lh, th, vh, hh);
            oc = math_rotate_point(oc, pp, -rad);
            cc = math_rotate_point(cc, oc,  rad);

            let nw = vh ? w :   Math.abs(cc.x - oc.x);
            let nh = hh ? h :   Math.abs(cc.y - oc.y); // todo abs -> proper formula for t/l
            nw = Math.max(nw, MIN_IMG_SIZE);
            nh = Math.max(nh, MIN_IMG_SIZE);
            if (imgv.mod_keep_ratio) {
                const { w, h } = imgv_KeepRatio(cc, oc, nw, nh, vh, hh, imgv.crop_real_ratio());
                nw = w;
                nh = h;
            }
            const    centered = imgv.mod_resize_centered();
            let nx = centered ? pp.x - nw / 2 :   vh ? oc.x - nw / 2 :   lh ? oc.x - nw :   oc.x;
            let ny = centered ? pp.y - nh / 2 :   hh ? oc.y - nh / 2 :   th ? oc.y - nh :   oc.y;
            // ^ tl-corner of image rotated around { centered ? pp : oc }
            // center of image image placed at nx,ny
            const center_new = { x: nx + nw / 2, y: ny + nh / 2 };
            const center_rot = centered ? pp : math_rotate_point(center_new, oc, -rad);
            // ^ centered ? pp : center rotated back around oc
            if (DEBUG) {
                debug_point_push({ x: nx,      y: ny      }, 'lime');
                debug_point_push({ x: nx,      y: ny + nh }, 'green');
                debug_point_push({ x: nx + nw, y: ny      }, 'green');
                debug_point_push({ x: nx + nw, y: ny + nh }, 'green');
                debug_point_push(pp, 'red');
                debug_point_push(oc, 'black');
                debug_point_push(cc, 'blue');
                debug_point_push(center_new, 'orange');
                debug_point_push(center_rot, 'gold');
            }
            const c_new = new Rekt(
                center_rot.x - nw / 2,
                center_rot.y - nh / 2,
                nw, nh
            );
            imgv.curr = imgv_curr_from_crop_real_c(c_new);
            // todo fix - oppo corner shakes a bit
        }
        else {
            const c_new = imgv_interact_resize_straight(cc, x, y, w, h, imgv.crop_real_ratio());
            imgv.curr = imgv_curr_from_crop_real_c(c_new);
        }
        return true;
    }
}
function imgv_curr_from_crop_real_c(crop_real_c) {
    const w = crop_real_c.w / imgv.crop.w;
    const h = crop_real_c.h / imgv.crop.h;
    const x = crop_real_c.x - imgv.crop.x * w;
    const y = crop_real_c.y - imgv.crop.y * h;
    return new Rekt(x, y, w, h);
}
function imgv_interact_crop_mode() { // CROP
    let cc = getCanvasCursorXY();
    if (imgv.is_dragging) {
        if (imgv.mod_drag_by_handle) imgv_interact_drag_image(cc);
        else imgv_interact_drag_cropping(cc);
        return true;
    }
    else if (imgv.is_resizing) {
        if (imgv.mod_drag_by_handle) {
            imgv_interact_drag_cropping(cc);
        }
        const { x, y, w, h } = imgv.crop_real_c();
        if (imgv.rotate) {
            const rad = math_rad_from_deg(imgv.rotate);
            const pp = imgv.pivot_point();
            cc = math_rotate_point(cc, pp, rad);
        }
        const ratio = imgv.curr.w / imgv.curr.h;
        const cr = imgv_interact_resize_straight(cc, x, y, w, h, ratio); // crop resized
        const nx = (cr.x - imgv.curr.x) / imgv.curr.w;
        const ny = (cr.y - imgv.curr.y) / imgv.curr.h;
        imgv.crop.x = math_clamp(0, 1, nx);
        imgv.crop.y = math_clamp(0, 1, ny);
        imgv.crop.w = math_clamp(0, 1 - imgv.crop.x, (cr.w / imgv.curr.w - imgv.crop.x + nx));
        imgv.crop.h = math_clamp(0, 1 - imgv.crop.y, (cr.h / imgv.curr.h - imgv.crop.y + ny));
        return true;
    }
}
function imgv_interact_drag_image(cc) {
    imgv.curr.x = cc.x - imgv.drag_ci.x;
    imgv.curr.y = cc.y - imgv.drag_ci.y;
}
function imgv_interact_drag_cropping(cc) {
    // todo handle rotated / flipped image ★
    const { x, y, w, h } = imgv.crop;
    if (x > 0.0 || y > 0.0 || w < 1.0 || h < 1.0) {
        const cc_dx = cc.x - imgv.drag_ci.x - imgv.curr.x;
        const cc_dy = cc.y - imgv.drag_ci.y - imgv.curr.y; // cursor difference
        imgv.crop.x = imgv.drag_crop.x + cc_dx / imgv.curr.w;
        imgv.crop.y = imgv.drag_crop.y + cc_dy / imgv.curr.h;
        if (imgv.crop.x < 0.0)
            imgv.crop.x = 0.0;
        if (imgv.crop.x > 1.0 - imgv.crop.w)
            imgv.crop.x = 1.0 - imgv.crop.w;
        if (imgv.crop.y < 0.0)
            imgv.crop.y = 0.0;
        if (imgv.crop.y > 1.0 - imgv.crop.h)
            imgv.crop.y = 1.0 - imgv.crop.h;
    }
}
function imgv_interact_resize_straight(cc, x, y, w, h, ratio) {
    const { lh, th, vh, hh } = imgv_AnalyzeHandle();
    let oc = imgv_OppositeCornerXY(x, y, w, h, lh, th, vh, hh);
    let nw = vh ? w :   lh ? w + (x - cc.x) :   cc.x - x;
    let nh = hh ? h :   th ? h + (y - cc.y) :   cc.y - y; // n = new
    nw = Math.max(nw, MIN_IMG_SIZE);
    nh = Math.max(nh, MIN_IMG_SIZE);
    if (imgv.mod_keep_ratio) {
        const { w, h } = imgv_KeepRatio(cc, oc, nw, nh, vh, hh, ratio);
        nw = w;
        nh = h;
    }
    const      center = imgv.mod_resize_centered();
    const rx = center ? x + (w - nw) / 2 :   vh ? oc.x - nw / 2 :   lh ? oc.x - nw :   x;
    const ry = center ? y + (h - nh) / 2 :   hh ? oc.y - nh / 2 :   th ? oc.y - nh :   y;
    const rw = nw;
    const rh = nh; // r = result
    return new Rekt(rx, ry, rw, rh);
}
function imgv_KeepRatio(cc, oc, w, h, vh, hh, ratio) {
    const d2 = Math.pow(cc.x - oc.x, 2) + Math.pow(cc.y - oc.y, 2);
    // todo check direction, don't treat it like abs
    if (hh) {
        w = Math.pow(d2, 0.5); // distance cc <-> oc = w
        h = w / ratio;
    }
    else if (vh) {
        h = Math.pow(d2, 0.5); // distance cc <-> oc = h
        w = h * ratio;
    }
    else {
        const ratio2 = Math.pow(ratio, 2); // = w2 / h2
        const w2_to_wh_sum2 = ratio2 / (1 + ratio2); // = w2 / (h2 + w2)
        const w2 = d2 * w2_to_wh_sum2;
        w = Math.pow(w2, 0.5); // distance cc <-> oc = diagonal
        h = w / ratio;
    }
    if (ratio < 1) {
        w = Math.max(w, MIN_IMG_SIZE);
        h = w / ratio; // tall
    }
    else {
        h = Math.max(h, MIN_IMG_SIZE);
        w = h * ratio; // wide
    }
    return new Size(w, h);
}
function imgv_OppositeCornerXY(x, y, w, h, lh, th, vh, hh){
    let oc_x = vh ? x + w / 2 :   lh ? x + w :   x;
    let oc_y = hh ? y + h / 2 :   th ? y + h :   y;
    return new Vek2(oc_x, oc_y); // opposite to grabbed handle
}
function imgv_AnalyzeHandle(handle) {
    handle ??= imgv.grabbed_handle;
    const classList = handle.classList;
    return {
        lh: classList.contains('l'),
        th: classList.contains('t'),
        vh: classList.contains('v'),
        hh: classList.contains('h'),
    };
}

function imgv_position_image(e, numpad_pos) {
    const ca_mods =  e.ctrlKey &&  e.altKey;
    const no_mods = !e.ctrlKey && !e.altKey; // S-numpad not working, C-1..2 and A-1..3 are taken
    if (!(ca_mods || no_mods)) return;
    const rect = no_mods
        ? imgv.crop_real_c() // work with visible selection frame
        : imgv.curr;         // work with original rect (same when not cropped)
    if (numpad_pos === 0) {
        const cc = getCanvasCursorXY();
        rect.x = cc.x - rect.w;
        rect.y = cc.y - rect.h;
    }
    else {
        const t =  numpad_pos >= 7;
        const b =  numpad_pos <= 3;
        const l = (numpad_pos) % 3 === 1;
        const r = (numpad_pos) % 3 === 0;
        rect.x = l ? 0 :   r ? Math.round(cw_true_w - rect.w) :   Math.round((cw_true_w - rect.w) / 2);
        rect.y = t ? 0 :   b ? Math.round(cw_true_h - rect.h) :   Math.round((cw_true_h - rect.h) / 2);
    }
    if (no_mods) imgv.curr = imgv_curr_from_crop_real_c(rect);
    placing_image_RENDER();
}
function imgv_drag_image(right, down) {
    if (imgv.in_crop_mode) {
        imgv.crop.x = math_clamp(0, 1 - imgv.crop.w, imgv.crop.x + right / imgv.curr.w);
        imgv.crop.y = math_clamp(0, 1 - imgv.crop.h, imgv.crop.y + down / imgv.curr.h);
    }
    else {
        imgv.curr.x += right;
        imgv.curr.y += down;
    }
    placing_image_RENDER();
}
function imgv_stretch_image(scale_x, scale_y) {
    if (imgv.in_crop_mode) {
        const new_w = math_clamp(MIN_IMG_SIZE / imgv.curr.w, 1, imgv.crop.w *  scale_x);
        const new_h = math_clamp(MIN_IMG_SIZE / imgv.curr.h, 1, imgv.crop.h * (scale_y ?? scale_x));
        imgv.crop.x = math_clamp(0, 1 - new_w, imgv.crop.x + (imgv.crop.w - new_w) / 2);
        imgv.crop.y = math_clamp(0, 1 - new_h, imgv.crop.y + (imgv.crop.h - new_h) / 2);
        imgv.crop.w = new_w;
        imgv.crop.h = new_h;
    }
    else {
        const ratio = imgv.curr.w / imgv.curr.h;
        const min_w = ratio > 1 ? MIN_IMG_SIZE * ratio : MIN_IMG_SIZE;
        const min_h = ratio < 1 ? MIN_IMG_SIZE * ratio : MIN_IMG_SIZE;
        const new_w = Math.max(min_w, imgv.curr.w *  scale_x);
        const new_h = Math.max(min_h, imgv.curr.h * (scale_y ?? scale_x));
        const crop_cx = imgv.crop.x + imgv.crop.w / 2;
        const crop_cy = imgv.crop.y + imgv.crop.h / 2;
        imgv.curr.x += (imgv.curr.w - new_w) * crop_cx;
        imgv.curr.y += (imgv.curr.h - new_h) * crop_cy;
        imgv.curr.w = new_w;
        imgv.curr.h = new_h;
    }
    placing_image_RENDER();
}
function imgv_resize_true_scale() {
    imgv.curr.x = imgv.curr.x + Math.floor((imgv.curr.w - imgv.og.w) / 2);
    imgv.curr.y = imgv.curr.y + Math.floor((imgv.curr.h - imgv.og.h) / 2);
    imgv.curr.w = imgv.og.w;
    imgv.curr.h = imgv.og.h;
    placing_image_RENDER();
}
function imgv_resize_stretch() {
    imgv.curr.x = 0;
    imgv.curr.y = 0;
    imgv.curr.w = canvas_draw.width;
    imgv.curr.h = canvas_draw.height;
    placing_image_RENDER();
}
function imgv_resize_stretch_crop() {
    const c = new Rekt(
        0, 0,
        canvas_draw.width,
        canvas_draw.height
    );
    imgv.curr = imgv_curr_from_crop_real_c(c);
    placing_image_RENDER();
}
function imgv_resize_canvas() {
    const image = imgv.crop_real_c();
    const canvas = new Rekt(0, 0, Math.ceil(image.w), Math.ceil(image.h));
    imgv.curr = imgv_curr_from_crop_real_c(canvas);
    const old_w = cw_true_w;
    const old_h = cw_true_h;
    cw_set_size(canvas.w, canvas.h);
    cw_center();
    history_write_canvas_size(old_w, old_h, cw_true_w, cw_true_h);
    placing_image_RENDER();
}
function imgv_vflip() {
    imgv.vflip = !imgv.vflip;
    placing_image_RENDER();
}
function imgv_hflip() {
    imgv.hflip = !imgv.hflip;
    placing_image_RENDER();
}
function imgv_restore() {
    if (imgv.in_crop_mode) {
        imgv.crop = new Rekt(0, 0, 1, 1);
    }
    else {
        imgv.vflip  = imgv.hflip        = false;
        imgv.rotate = in_imgv_rot.value = 0;
        imgv_sel.style.transform = '';
        imgv_handles_restyle();
    }
    placing_image_RENDER();
}
function imgv_rotate(deg) {
    imgv_set_rotation(imgv.rotate + deg);
}
function imgv_set_rotation(deg) {
    if (!imgv) return;
    imgv.rotate = in_imgv_rot.value = (360 + deg % 360) % 360; // [0,360)
    imgv_sel.style.transform = `rotate(${imgv.rotate}deg)`;
    placing_image_RENDER();
    imgv_handles_restyle();
}
function imgv_enter_crop_mode() {
    imgv.in_crop_mode = true;
    imgv_set_mode();
}
function imgv_enter_drag_mode() {
    imgv.in_crop_mode = false;
    imgv_set_mode();
}
function imgv_set_mode() {
    butt_imgv_c.classList.remove('active')
    butt_imgv_x.classList.remove('active')
    const active = imgv.in_crop_mode ? butt_imgv_c : butt_imgv_x;
    active.classList.add('active');
    panel_aux_items
        .filter (x => x.classList.contains('tool_imgv') && x.classList.contains('modal'))
        .forEach(x => x.classList.toggle('hide', !x.classList.contains(active.dataset.mode)));
}
function imgv_pixelated_toggle() {
    imgv_pixelated = !imgv_pixelated;
    cd_ctx.imageSmoothingEnabled = !imgv_pixelated;
    co_ctx.imageSmoothingEnabled = !imgv_pixelated;
    placing_image_RENDER();
}

const handles = [ hand_tl, hand_tt, hand_tr, hand_rr, hand_br, hand_bb, hand_bl, hand_ll ];
const handle_cursors = [ 'nw', 'ns', 'ne', 'ew' ];

function imgv_handles_restyle() {
    const j = imgv.rotate ? Math.floor((imgv.rotate + 22.5) / 45) : 0; // 0..8
    const o = cw_hflip !== cw_vflip ?  2 : 0;
    const k = cw_hflip !== cw_vflip ? -1 : 1;
    for (let i = 0; i < 8; i++)
        handles[(8 + o + i * k - j) % 8].dataset.cursor = handle_cursors[i % 4];
}

function SETUP_IMAGE_PLACING() {
    butt_imgv_s1.onclick = imgv_resize_true_scale;
    butt_imgv_s2.onclick = imgv_resize_stretch;
    butt_imgv_s3.onclick = imgv_resize_stretch_crop;
    butt_imgv_rs.onclick = imgv_resize_canvas;
    butt_imgv_vf.onclick = imgv_vflip;
    butt_imgv_hf.onclick = imgv_hflip;
    butt_imgv_rl.onclick = e => imgv_rotate(e.shiftKey ? -15 : -90);
    butt_imgv_rr.onclick = e => imgv_rotate(e.shiftKey ? +15 : +90);
    butt_imgv_re.onclick = imgv_restore;
    butt_imgv_c .onclick = imgv_enter_crop_mode;
    butt_imgv_x .onclick = imgv_enter_drag_mode;
    butt_imgv_px.onclick = imgv_pixelated_toggle;
    butt_imgv_dp.onclick = () => cd_draw_pasted_image(null, true);
    document.addEventListener('pointerdown', imgv_interaction_start);
    document.addEventListener('pointermove', imgv_interact);
    document.addEventListener('pointerup',   imgv_interaction_stop);
    document.addEventListener('keydown',     imgv_interaction_apply_mods);
    document.addEventListener('keyup',       imgv_interaction_apply_mods);
    document.addEventListener('keydown', e => {
        if (imgv && !anySel()) {
            if      (key_is(e, '1^a')) bind(e, butt_imgv_s1, imgv_resize_true_scale);
            else if (key_is(e, '2^a')) bind(e, butt_imgv_s2, imgv_resize_stretch);
            else if (key_is(e, '3^a')) bind(e, butt_imgv_s3, imgv_resize_stretch_crop);
            else if (key_is(e, '4^a')) bind(e, butt_imgv_rs, imgv_resize_canvas);
            else if (key_is(e, 'w'  )) bind(e, butt_imgv_vf, imgv_vflip);
            else if (key_is(e, 'd'  )) bind(e, butt_imgv_hf, imgv_hflip);
            else if (key_is(e, 'r'  )) bind(e, butt_imgv_re, imgv_restore);
            else if (key_is(e, 'c'  )) bind(e, butt_imgv_c, imgv_enter_crop_mode);
            else if (key_is(e, 'x'  )) bind(e, butt_imgv_x, imgv_enter_drag_mode);
            else if (key_is(e, 'q^S')) bind(e, butt_imgv_rl, () => imgv_rotate(e.shiftKey ? -15 : -90));
            else if (key_is(e, 'e^S')) bind(e, butt_imgv_rr, () => imgv_rotate(e.shiftKey ? +15 : +90));
            else if (key_is(e, 'F2' )) bind(e, butt_imgv_px, imgv_pixelated_toggle);
            else if (key_is(e, 'q^a')) fx_click(inputs_imgv, 0) || in_imgv_rot.focus() || e.preventDefault();
            else if (key_is(e, 'v'   )) imgv_position_image(e, 0) || e.preventDefault();
            else if (key_is(e, '0^CA')) imgv_position_image(e, 0) || e.preventDefault();
            else if (key_is(e, '1^CA')) imgv_position_image(e, 1) || e.preventDefault();
            else if (key_is(e, '2^CA')) imgv_position_image(e, 2) || e.preventDefault();
            else if (key_is(e, '3^CA')) imgv_position_image(e, 3) || e.preventDefault();
            else if (key_is(e, '4^CA')) imgv_position_image(e, 4) || e.preventDefault();
            else if (key_is(e, '5^CA')) imgv_position_image(e, 5) || e.preventDefault();
            else if (key_is(e, '6^CA')) imgv_position_image(e, 6) || e.preventDefault();
            else if (key_is(e, '7^CA')) imgv_position_image(e, 7) || e.preventDefault();
            else if (key_is(e, '8^CA')) imgv_position_image(e, 8) || e.preventDefault();
            else if (key_is(e, '9^CA')) imgv_position_image(e, 9) || e.preventDefault();
            else if (key_is(e, AR + '^ACS')) imgv_drag_image(+arrow_move_speed(e), 0) || e.preventDefault();
            else if (key_is(e, AL + '^ACS')) imgv_drag_image(-arrow_move_speed(e), 0) || e.preventDefault();
            else if (key_is(e, AD + '^ACS')) imgv_drag_image(0, +arrow_move_speed(e)) || e.preventDefault();
            else if (key_is(e, AU + '^ACS')) imgv_drag_image(0, -arrow_move_speed(e)) || e.preventDefault();
            else if (key_is(e, BL + '^ACS')) imgv_stretch_image(1 / arrow_zoom_speed(e))    || e.preventDefault();
            else if (key_is(e, BR + '^ACS')) imgv_stretch_image(    arrow_zoom_speed(e))    || e.preventDefault();
            else if (key_is(e,     'j^ACS')) imgv_stretch_image(1, 1 / arrow_zoom_speed(e)) || e.preventDefault();
            else if (key_is(e,     'k^ACS')) imgv_stretch_image(1,     arrow_zoom_speed(e)) || e.preventDefault();
            else if (key_is(e,     'i^ACS')) imgv_stretch_image(1 / arrow_zoom_speed(e), 1) || e.preventDefault();
            else if (key_is(e,     'o^ACS')) imgv_stretch_image(    arrow_zoom_speed(e), 1) || e.preventDefault();
            if (imgv.in_crop_mode) return;
            if      (key_is(e, 'd^c')) bind(e, butt_imgv_dp, () => cd_draw_pasted_image(null, true));
        }
    });
    in_imgv_rot.addEventListener('focus', () => imgv_rot_value_prev = imgv.rotate);
    in_imgv_rot.addEventListener('input', () => imgv_set_rotation(Number(in_imgv_rot.value)));
    in_imgv_rot.addEventListener('change', () => {
        imgv_set_rotation(Number(in_imgv_rot.value));
        in_imgv_rot.blur();
    });
    inputs_imgv.addEventListener('submit', e => {
        e.preventDefault();
        imgv_set_rotation(Number(in_imgv_rot.value));
        in_imgv_rot.blur();
    });
    in_imgv_rot.addEventListener('keydown', e => {
        if (key_is(e, 'Tab') || key_is(e, 'Enter')) {
            fx_click(inputs_imgv, 2);
            imgv_set_rotation(Number(in_imgv_rot.value));
        }
        else if (key_is(e, 'Escape')) {
            fx_click(inputs_imgv, 1);
            imgv_set_rotation(imgv_rot_value_prev);
        }
        else return;
        // leave input field
        in_imgv_rot.blur();
        e.preventDefault();
        e.stopPropagation(); // don't exit imgv
    });
}
function arrow_move_speed(e) {
    return e.altKey ? 125 : e.ctrlKey ? 25 : e.shiftKey ? 5 : 1;
}
function arrow_zoom_speed(e) {
    return e.altKey ? 2 : e.ctrlKey ? 1.25 : e.shiftKey ? 1.05 : 1.01;
}
//#endregion

//#region RECT SELECTION

let rect_mode, rect;

function rect_enable() {
    vp.classList.add('selecting');
    tips_rect.classList.remove('hide');
    rect_mode = true;
    rect_remove_rect();
}
function rect_disable() {
    vp.classList.remove('selecting');
    tips_rect.classList.add('hide');
    rect_mode = false;
    rect_remove_rect();
}

function rect_selection_start(e) {
    if (rect_mode) {
        rect_remove_rect();
        imgv_sel.style = '';
        imgv_sel.classList.add('selecting');
        imgv_wrapper.classList.remove('hide');
        butt_rect_no.classList.remove('off');
        tips_rect_h1.classList.add('on');
        const cc = getCanvasCursorXY(false, e);
        rect = {
            selecting: { p1: cc, p2: cc },
            curr: new Rekt(0, 0, 0, 0),
            selected: false,
            /* drag start snapshot - cursor on selection */ drag: new Vek2(),
            grabbed_handle: null,
            is_dragging: false,
            is_resizing: true,
            is_editing: () => rect.selected && (rect.is_dragging || rect.is_resizing),
            /*  shift */ mod_keep_ratio:     false,
            /*   ctrl */ mod_drag_by_handle: false,
            /*    alt */ mod_drag_canvas:    false,
            /*    alt */ mod_resize_centered: () => rect.mod_drag_canvas,
        };
        rect_RENDER_selection();
    }
}
function rect_selection_select() {
    if (rect_mode && rect.selecting && rect.is_resizing) {        
        let cc = getCanvasCursorXY();
        if (rect.mod_drag_canvas)
            return cw_drag();
        if (rect.mod_drag_by_handle) {
            const nx = cc.x - rect.drag.x;
            const ny = cc.y - rect.drag.y;
            const { p1, p2 } = rect.selecting;
            if (p1.x < p2.x) rect.selecting.p1.x = nx;
            else {
                const w = p1.x - p2.x;
                rect.selecting.p2.x = nx;
                rect.selecting.p1.x = nx + w;
            }
            if (p1.y < p2.y) rect.selecting.p1.y = ny;
            else {
                const h = p1.y - p2.y;
                rect.selecting.p2.y = ny;
                rect.selecting.p1.y = ny + h;
            }
        }
        rect.selecting.p2 = cc;
        rect_RENDER_selection();
        if (rect.mod_keep_ratio) {
            const { lh, th, vh, hh } = imgv_AnalyzeHandle(rect.grabbed_handle);
            const { x, y, w, h } = rect.curr;
            const oc = imgv_OppositeCornerXY(x, y, w, h, lh, th, vh, hh);
            const nw = vh ? w :   lh ? w + (x - cc.x) :   cc.x - x;
            const nh = hh ? h :   th ? h + (y - cc.y) :   cc.y - y; // n = new
            {
                const { w, h } = imgv_KeepRatio(cc, oc, nw, nh, vh, hh, 1.0);
                const { p1, p2 } = rect.selecting;
                rect.selecting.p2.x = p1.x < p2.x ? p1.x + w : p1.x - w;
                rect.selecting.p2.y = p1.y < p2.y ? p1.y + h : p1.y - h;
            }
            rect_RENDER_selection();
        }
    }
}
function rect_selection_end() {
    if (rect_mode && rect.selecting) {
        const { p1, p2 } = rect.selecting;
        const xd = Math.abs(p1.x - p2.x);
        const yd = Math.abs(p1.y - p2.y);
        if (xd < 2 && yd < 2) rect_cancel_selection();
        else {
            let { p1, p2 } = rect.selecting;
            p1.x = math_clamp(0, cw_true_w, p1.x);
            p1.y = math_clamp(0, cw_true_h, p1.y);
            p2.x = math_clamp(0, cw_true_w, p2.x);
            p2.y = math_clamp(0, cw_true_h, p2.y);
            rect_RENDER_selection(true);
            rect.grabbed_handle = null;
            rect.is_resizing = false;
            rect.selecting = null;
            rect.selected = true;
            rect_selected_buttons_toggle_off(false);
        }
        imgv_sel.classList.remove('selecting');
        tips_rect_h1.classList.remove('on');
        tips_rect_h2.classList.add('on');
    }
}

function rect_cancel_selection() {
    if (rect.selected || rect.selecting) {
        rect_remove_rect();
    }
}
function rect_remove_rect() {
    rect = null;
    rect_selected_buttons_toggle_off(true);
    vp.classList.remove('sel-draggable');
    vp.classList.remove('sel-dragging');
    imgv_wrapper.classList.add('hide');
    tips_rect_h1.classList.remove('on');
    tips_rect_h2.classList.remove('on');
    tips_rect_h3.classList.remove('on');
}
function rect_selected_buttons_toggle_off(b) {
    butt_rect_cp.classList.toggle('off', b);
    butt_rect_ct.classList.toggle('off', b);
    butt_rect_ex.classList.toggle('off', b);
    butt_rect_dp.classList.toggle('off', b);
    butt_sel_inv.classList.toggle('off', b);
    butt_sel_del.classList.toggle('off', b);
    butt_sel_fil.classList.toggle('off', b);
    butt_rect_no.classList.toggle('off', b);
}
function rect_RENDER_selection() {
    if (rect.selecting) {
        const { p1, p2 } = rect.selecting;
        const x = Math.min(p1.x, p2.x);
        const y = Math.min(p1.y, p2.y);
        const w = Math.max(p1.x, p2.x) - x;
        const h = Math.max(p1.y, p2.y) - y;
        rect.curr = new Rekt(x, y, w, h);
        rect.grabbed_handle =
            x === p2.x && y === p2.y ? hand_tl :
            x === p1.x && y === p1.y ? hand_br :
            x === p1.x && y === p2.y ? hand_tr : hand_bl;
    }
    imgv_sel.style.left   = `${rect.curr.x}px`;
    imgv_sel.style.top    = `${rect.curr.y}px`;
    imgv_sel.style.width  = `${rect.curr.w}px`;
    imgv_sel.style.height = `${rect.curr.h}px`;
}

function rect_edit_selection_start(handle, e) {
    if (rect && !touch_gesture_active) {
        if (rect.grabbed_handle = handle) {
            rect.is_resizing = true;
            tips_rect_h2.classList.remove('on');
            tips_rect_h3.classList.add('on');
            vp.dataset.cursor = rect.grabbed_handle.dataset.cursor;
        }
        else if (rect.mod_drag_canvas) {
            cw_drag_enable();
            cw_drag_start();
        }
        else { // selection drag
            rect.is_dragging = true;
            vp.classList.add('sel-dragging');
            rect_save_drag_snapshot(e);
        }
    }    
}
function rect_edit_selection_edit() {
    if (rect && !touch_gesture_active) {
        if (rect.is_dragging && rect.mod_drag_canvas)
            return cw_drag();
        let cc = getCanvasCursorXY();
        if (rect.is_dragging) {
            rect_interact_drag(cc);
            rect_RENDER_selection();
        }
        else if (rect.is_resizing) {
            if (rect.mod_drag_by_handle) {
                rect_interact_drag(cc);
            }
            const { x, y, w, h } = rect.curr;
            rect.curr = rect_interact_resize(cc, x, y, w, h);
            rect_RENDER_selection();
        }
    }
}
function rect_interact_drag(cc) {
    rect.curr.x = cc.x - rect.drag.x;
    rect.curr.y = cc.y - rect.drag.y;
}
function rect_interact_resize(cc, x, y, w, h) { // bro copied homework 😮😧
    return selection_interact_resize(rect, cc, x, y, w, h);
}
function selection_interact_resize(selection, cc, x, y, w, h) {
    const { lh, th, vh, hh } = imgv_AnalyzeHandle(selection.grabbed_handle);
    const oc = imgv_OppositeCornerXY(x, y, w, h, lh, th, vh, hh);
    let nw = vh ? w :   lh ? w + (x - cc.x) :   cc.x - x;
    let nh = hh ? h :   th ? h + (y - cc.y) :   cc.y - y; // n = new
    nw = Math.max(nw, MIN_IMG_SIZE);
    nh = Math.max(nh, MIN_IMG_SIZE);
    if (selection.mod_keep_ratio) {
        const { w, h } = imgv_KeepRatio(cc, oc, nw, nh, vh, hh, 1.0);
        nw = w;
        nh = h;
    }
    const center = selection.mod_resize_centered
        ? selection.mod_resize_centered()
        : selection.mod_drag_canvas;
    const rx = center ? x + (w - nw) / 2 :   vh ? oc.x - nw / 2 :   lh ? oc.x - nw :   x;
    const ry = center ? y + (h - nh) / 2 :   hh ? oc.y - nh / 2 :   th ? oc.y - nh :   y;
    const rw = nw;
    const rh = nh; // r = result
    return new Rekt(rx, ry, rw, rh);
}
function rect_edit_selection_end() {
    if (rect) {
        let { x, y, w, h } = rect.curr;
        rect.curr.x = math_clamp(0, cw_true_w, x);
        rect.curr.y = math_clamp(0, cw_true_h, y);
        rect.curr.w = math_clamp(0, cw_true_w - rect.curr.x, w - rect.curr.x + x);
        rect.curr.h = math_clamp(0, cw_true_h - rect.curr.y, h - rect.curr.y + y);
        rect_RENDER_selection();
        rect.is_dragging = false;
        rect.is_resizing = false;
        rect.grabbed_handle = null;
        vp.classList.remove('sel-dragging');
        vp.dataset.cursor = '';
        tips_rect_h3.classList.remove('on');
        tips_rect_h2.classList.add('on');
        if (rect.mod_drag_canvas)
            cw_drag_disable();
    }
}

function rect_selection_interaction_start(e) {
    if (!rect_mode || touch_gesture_active) return;
    const h = e.target.closest('.handle');
    const c = e.ctrlKey;
    const a = e.altKey;
    const move = e.pointerType === 'touch' && e.target === imgv_sel; // mobile & inside rect
    if (rect?.selected && (h || c || move)) rect_edit_selection_start(h, e);
    else if (!c && !a)                      rect_selection_start(e);
}
function rect_selection_interact(e) {
    if (!rect || touch_gesture_active) return;
    if      (rect.is_editing()) rect_edit_selection_edit();
    else if (rect.selecting)    rect_selection_select();
}
function rect_selection_interaction_end(e) {
    if (!rect || touch_gesture_active) return;
    if      (rect.is_editing()) rect_edit_selection_end();
    else if (rect.selecting)    rect_selection_end();
}

function rect_apply_mods(e, keydown) {
    if (!rect) return;
    if (rect.selected && e.code.startsWith('Control')) {
        vp.classList.toggle('sel-draggable', keydown);
    }
    if (rect_mode && (rect.selected || rect.selecting)) {
        if (!rect.mod_keep_ratio && e.shiftKey) {
            // ~
        }
        else if (rect.mod_keep_ratio && !e.shiftKey) {
            // ~
        }
        if (!rect.mod_drag_by_handle && e.ctrlKey) {
            if (rect.is_resizing) {
                rect_save_drag_snapshot();
            }
        }
        else if (rect.mod_drag_by_handle && !e.ctrlKey) {
            // ~
        }
        if (!rect.mod_drag_canvas && e.altKey) {
            if (rect.is_dragging || rect.selecting)
                cw_drag_enable() || cw_drag_start();
        }
        else if (rect.mod_drag_canvas && !e.altKey) {
            if (cw_draggable) cw_drag_disable();
            e.preventDefault(); // firefox menu bar
        }
        rect.mod_keep_ratio     = e.shiftKey;
        rect.mod_drag_by_handle = e. ctrlKey;
        rect.mod_drag_canvas    = e.  altKey;
        rect_selection_interact();
    } // as in imgv
}
function rect_save_drag_snapshot(e) {
    const cc = getCanvasCursorXY(false, e);
    rect.drag.x = cc.x - rect.curr.x;
    rect.drag.y = cc.y - rect.curr.y;
}

function rect_selection_canvas() {
    const canvas_temp = document.createElement('canvas');
    const { x, y, w, h } = rect.curr;
    canvas_temp.width  = w;
    canvas_temp.height = h;
    const ctx = canvas_temp.getContext('2d');
    ctx.drawImage(canvas_draw, x, y, w, h, 0, 0, w, h);
    return canvas_temp;
}

function rect_selection_copy() {
    const canvas_temp = rect_selection_canvas();
    cd_copy_canvas_to_clipboard(canvas_temp, 'fx-copied-part');
}

function rect_selection_paste_in_place(extract) {
    if (!rect?.selected) return;
    const r = rect.curr;
    const selection = new Rekt(r.x, r.y, r.w, r.h);
    const canvas_temp = rect_selection_canvas();
    temp_fx(cw, 'fx-copied-part', 500);
    canvas_temp.toBlob((blob) => {
        if (extract) cd_fill_rect(selection, 'white');
        rect_cancel_selection();
        image_init(URL.createObjectURL(blob), () => {
            imgv.curr.x = selection.x;
            imgv.curr.y = selection.y;
            placing_image_RENDER();
            imgv_handles_restyle();
        });
    }, 'image/png');
}

function rect_selection_cut() {
    rect_selection_copy();
    cd_fill_rect(rect.curr, 'white');
    rect_cancel_selection();
}
function selection_is_selected() {
    return rect?.selected || laso?.selected;
}
function selection_cancel() {
    if      (rect) rect_cancel_selection();
    else if (laso?.drawing) laso_cancel_drawing();
    else if (laso) laso_cancel_selection();
}
function selection_copy() {
    if      (rect?.selected) rect_selection_copy();
    else if (laso?.selected) laso_selection_copy();
}
function selection_cut() {
    if      (rect?.selected) rect_selection_cut();
    else if (laso?.selected) laso_selection_cut();
}
function selection_delete() {
    if (rect?.selected) {
        cd_fill_rect(rect.curr, 'white');
        rect_cancel_selection();
    }
    else if (laso?.selected) {
        laso_fill_pixels(laso.mask, 'white');
        selection_write_canvas_history();
        laso_cancel_selection();
    }
}
function selection_fill() {
    if (rect?.selected)
        cd_fill_rect(rect.curr, color);
    else if (laso?.selected) {
        laso_fill_pixels(laso.mask, color);
        selection_write_canvas_history();
    }
}
function selection_paste_in_place(extract) {
    if      (rect?.selected) rect_selection_paste_in_place(extract);
    else if (laso?.selected) laso_selection_paste_in_place(extract);
}
function selection_invert_color() {
    const selection = rect?.selected
        ? rect.curr
        : laso?.selected
            ? (laso.is_dragging || laso.is_resizing ? laso.curr : laso.bounds)
            : null;
    if  (!selection) return;

    const left = Math.max(0, Math.floor(selection.x));
    const top  = Math.max(0, Math.floor(selection.y));
    const right  = Math.min(canvas_draw.width,  Math.ceil(selection.x + selection.w));
    const bottom = Math.min(canvas_draw.height, Math.ceil(selection.y + selection.h));
    const width  = right - left;
    const height = bottom - top;
    if (width <= 0 || height <= 0) return;

    const image = cd_ctx.getImageData(left, top, width, height);
    const mask = !rect?.selected
        ? laso.mask.getContext('2d').getImageData(left, top, width, height).data
        : null;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            const coverage = mask
                ? mask[i + 3] / 255
                : Math.max(0, Math.min(selection.x + selection.w, left + x + 1) - Math.max(selection.x, left + x))
                * Math.max(0, Math.min(selection.y + selection.h, top  + y + 1) - Math.max(selection.y, top  + y));
            if (!coverage) continue;
            image.data[i]     = Math.round(image.data[i]     + (255 - image.data[i]     * 2) * coverage);
            image.data[i + 1] = Math.round(image.data[i + 1] + (255 - image.data[i + 1] * 2) * coverage);
            image.data[i + 2] = Math.round(image.data[i + 2] + (255 - image.data[i + 2] * 2) * coverage);
        }
    }
    cd_ctx.putImageData(image, left, top);
    selection_write_canvas_history();
}
function SETUP_RECT() {
    butt_rect_no.onclick =       selection_cancel;
    butt_rect_cp.onclick =       selection_copy;
    butt_rect_ct.onclick =       selection_cut;
    butt_rect_ex.onclick = () => selection_paste_in_place(true);
    butt_rect_dp.onclick = () => selection_paste_in_place(false);
    butt_sel_inv.onclick =       selection_invert_color;
    butt_sel_del.onclick =       selection_delete;
    butt_sel_fil.onclick =      selection_fill;
    document.addEventListener('pointerdown',  rect_selection_interaction_start);
    document.addEventListener('pointermove',  rect_selection_interact);
    document.addEventListener('pointerup',    rect_selection_interaction_end);
    document.addEventListener('keydown', e => rect_apply_mods(e, true));
    document.addEventListener('keyup',   e => rect_apply_mods(e, false));
    document.addEventListener('keydown', e => {
        if ((rect || laso?.selected || laso?.drawing) && !anySel()) {
            if      (key_is(e, 'Escape')) bind(e, butt_rect_no,       selection_cancel);
            else if (key_is(e, 'e^c'   )) bind(e, butt_rect_ex, () => selection_paste_in_place(true));
            else if (key_is(e, 'd^c'   )) bind(e, butt_rect_dp, () => selection_paste_in_place(false));
            else if (key_is(e, 'v'     )) bind(e, butt_sel_inv,       selection_invert_color);
            else if (key_is(e, 'd^s'   )) bind(e, butt_sel_del,       selection_delete);
            else if (key_is(e, 'f'     ) && selection_is_selected())
                bind(e, butt_sel_fil, selection_fill);
        }
    });
    document.addEventListener('copy', e => {
        if (selection_is_selected() && !anySel()) bind(e, butt_rect_cp, selection_copy);
    });
    document.addEventListener('cut', e => {
        if (selection_is_selected() && !anySel()) bind(e, butt_rect_ct, selection_cut);
    });
}
//#endregion

//#region LASO SELECTION

const cl_ctx = canvas_laso.getContext('2d');
const laso_history = [];
let   laso_history_index = 0;
let   laso, laso_mode = 'add';
let   laso_zoom_scale;
let   laso_zoom_update_timeout;

function laso_zoom_update() {
    if (laso_zoom_scale === cw_scale) return;
    if (!laso) {
        laso_zoom_scale = cw_scale;
        return;
    }
    if (navigator.maxTouchPoints > 0) {
        clearTimeout(laso_zoom_update_timeout);
        laso_zoom_update_timeout = setTimeout(laso_zoom_refresh, 100);
        return;
    }
    laso_zoom_refresh();
}

function laso_zoom_refresh() {
    if (laso_zoom_scale === cw_scale) return;
    const border_unit = Math.max(1, 1 / cw_scale);
    const previous_unit = laso_zoom_scale == null
        ? border_unit
        : Math.max(1, 1 / laso_zoom_scale);
    laso_zoom_scale = cw_scale;
    if (!laso) return;
    const outline_changed = laso.selected && laso.outline_unit !== border_unit;
    if (outline_changed) laso_create_outline(laso.mask);
    if (outline_changed || (laso.drawing && previous_unit !== border_unit))
        laso_render();
}

function laso_canvas_resize() {
    if (laso) laso_rebuild_mask();
}
function laso_create() {
    return {
        mask: laso_new_mask(),
        outline: null,
        outline_work: null,
        drawing_work: null,
        drawing_preview_width: 0,
        drawing_preview_height: 0,
        outline_unit: null,
        selected: false,
        preview_bounds: null,
        bounds: null,
        curr: null,
    };
}

function laso_enable() {
    vp.classList.add('selecting');
    tips_laso.classList.remove('hide');
    imgv_wrapper.classList.add('hide');
    imgv_sel.classList.remove('selecting');
    imgv_sel.style.display = 'none';
    laso = laso_create();
    laso_rebuild_mask();
    laso_set_mode('add');
}
function laso_disable() {
    vp.classList.remove('selecting');
    vp.classList.remove('sel-dragging');
    tips_laso.classList.add('hide');
    laso_cancel_selection();
    imgv_sel.style.display = '';
    imgv_wrapper.classList.add('hide');
}
function laso_set_mode(mode, alt_key = false, ctrl_key = false) {
    laso_mode = mode;
    laso_update_mode_buttons(alt_key);
    laso_render();
    laso_update_cursor(ctrl_key);
}
function laso_effective_operation(alt_key = false) {
    if (alt_key && laso_mode === 'add') return 'sub';
    if (alt_key && laso_mode === 'sub') return 'add';
    return laso_mode;
}
function laso_update_mode_buttons(alt_key = false) {
    const active_mode = laso_effective_operation(alt_key);
    butt_laso_add.classList.toggle('active', active_mode === 'add');
    butt_laso_sub.classList.toggle('active', active_mode === 'sub');
    butt_laso_set.classList.toggle('active', active_mode === 'set');
    butt_laso_mov.classList.toggle('active', active_mode === 'move');
}
function laso_update_cursor(ctrl_key = false) {
    vp.classList.toggle('sel-draggable',
        !!laso?.selected && !laso.drawing && (laso_mode === 'move' || ctrl_key));
}
function laso_cancel_drawing() {
    if (!laso?.drawing) return;
    laso.drawing = null;
    laso.drawing_preview_width = 0;
    laso.drawing_preview_height = 0;
    laso_history_update_ui();
    laso_render();
}
function laso_cancel_selection() {
    if (laso?.mod_drag_canvas && cw_draggable) cw_drag_disable();
    if (laso) {
        laso.drawing = null;
        laso.is_dragging = false;
        laso.is_resizing = false;
        laso.grabbed_handle = null;
        laso.transform_bounds = null;
        if (laso.selected) laso_history_commit({ type: 'clear' });
        else laso_rebuild_mask();
    }
    laso = null;
    vp.classList.remove('sel-draggable');
    vp.classList.remove('sel-dragging');
    vp.dataset.cursor = '';
    tips_laso_h1.classList.remove('on');
    tips_laso_h2.classList.remove('on');
    tips_laso_h3.classList.remove('on');
    rect_selected_buttons_toggle_off(true);
    laso_render();
}
function laso_new_mask() {
    const mask = document.createElement('canvas');
    mask.width  = cw_true_w;
    mask.height = cw_true_h;
    return mask;
}
function laso_clone_mask(source) {
    const copy = laso_new_mask();
    copy.getContext('2d').drawImage(source, 0, 0);
    return copy;
}
let laso_border_pattern, laso_border_pattern_unit;
function laso_get_border_pattern(unit) {
    const tile_size = Math.max(8, Math.round(8 * unit));
    const pattern_unit = tile_size / 8;
    if (!laso_border_pattern || laso_border_pattern_unit !== pattern_unit) {
        const tile = document.createElement('canvas');
        tile.width = tile.height = tile_size;
        const tile_ctx = tile.getContext('2d');
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                tile_ctx.fillStyle = (x + y) % 8 < 4 ? 'white' : 'black';
                tile_ctx.fillRect(
                    x * pattern_unit,
                    y * pattern_unit,
                    pattern_unit,
                    pattern_unit
                );
            }
        }
        laso_border_pattern = cl_ctx.createPattern(tile, 'repeat');
        laso_border_pattern_unit = pattern_unit;
    }
    return laso_border_pattern;
}
function laso_create_outline(mask) {
    if (!laso.outline || laso.outline.width !== mask.width || laso.outline.height !== mask.height)
        laso.outline = laso_new_mask();
    if (!laso.outline_work || laso.outline_work.width !== mask.width || laso.outline_work.height !== mask.height)
        laso.outline_work = laso_new_mask();
    const outline = laso.outline;
    const outline_ctx = outline.getContext('2d');
    outline_ctx.globalCompositeOperation = 'source-over';
    outline_ctx.clearRect(0, 0, outline.width, outline.height);
    outline_ctx.drawImage(mask, 0, 0);
    laso_make_outline(
        outline, laso.outline_work, outline.width, outline.height,
        0, 0, outline.width, outline.height
    );
    laso.outline_unit = Math.max(1, 1 / cw_scale);
}
function laso_make_outline(
    outline, eroded, width, height, origin_x, origin_y, clear_width, clear_height
) {
    const border_unit = Math.max(1, 1 / cw_scale);
    const eroded_ctx = eroded.getContext('2d');
    eroded_ctx.globalCompositeOperation = 'source-over';
    eroded_ctx.clearRect(0, 0, clear_width, clear_height);
    eroded_ctx.drawImage(
        outline, 0, 0, clear_width, clear_height,
        0, 0, clear_width, clear_height
    );
    eroded_ctx.globalCompositeOperation = 'destination-in';
    for (const [x, y] of [
        [-border_unit, 0], [border_unit, 0], [0, -border_unit], [0, border_unit],
    ])
        eroded_ctx.drawImage(
            outline, 0, 0, clear_width, clear_height,
            x, y, clear_width, clear_height
        );

    const outline_ctx = outline.getContext('2d');
    outline_ctx.globalCompositeOperation = 'destination-out';
    outline_ctx.drawImage(
        eroded, 0, 0, clear_width, clear_height,
        0, 0, clear_width, clear_height
    );
    outline_ctx.globalCompositeOperation = 'source-in';
    const pattern = laso_get_border_pattern(border_unit);
    if (origin_x || origin_y)
        pattern.setTransform(new DOMMatrix([1, 0, 0, 1, -origin_x, -origin_y]));
    outline_ctx.fillStyle = pattern;
    outline_ctx.fillRect(0, 0, width, height);
    if (origin_x || origin_y)
        pattern.setTransform(new DOMMatrix());
    outline_ctx.globalCompositeOperation = 'source-over';
}
function laso_mask_bounds(mask, sharp = false) {
    const { width, height } = mask;
    const ctx = mask.getContext('2d');
    const image_data = ctx.getImageData(0, 0, width, height);
    const data = image_data.data;
    let min_x = width, min_y = height, max_x = -1, max_y = -1;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const alpha_index = (y * width + x) * 4 + 3;
            if (sharp)
                data[alpha_index] = data[alpha_index] >= 128 ? 255 : 0;
            if (!data[alpha_index]) continue;
            min_x = Math.min(min_x, x);
            min_y = Math.min(min_y, y);
            max_x = Math.max(max_x, x);
            max_y = Math.max(max_y, y);
        }
    }
    if (sharp)
        ctx.putImageData(image_data, 0, 0);
    return max_x < min_x ? null : new Rekt(min_x, min_y, max_x - min_x + 1, max_y - min_y + 1);
}
function laso_transform_rect(rect, transform) {
    return {
        x: transform.offset_x + rect.x * transform.scale_x,
        y: transform.offset_y + rect.y * transform.scale_y,
        w: rect.w * transform.scale_x,
        h: rect.h * transform.scale_y,
    };
}
function laso_trace_closed_path(ctx, points, smooth) {
    if (smooth && points.length >= 3) {
        const start = vek2_mid_point(points.at(-1), points[0]);
        ctx.moveTo(start.x, start.y);
        for (let i = 0; i < points.length; i++) {
            const point = points[i];
            const next = points[(i + 1) % points.length];
            const midpoint = vek2_mid_point(point, next);
            ctx.quadraticCurveTo(point.x, point.y, midpoint.x, midpoint.y);
        }
    }
    else {
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++)
            ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath();
}
function laso_apply_vector_action(shapes, action) {
    if (action.type === 'path') {
        if (action.mode === 'set') shapes.length = 0;
        shapes.push({
            mode: action.mode,
            points: action.points.map(point => new Vek2(point.x, point.y)),
            smooth: action.smooth ?? true,
            clips: [],
        });
    }
    else if (action.type === 'clear') {
        shapes.length = 0;
    }
    else if (action.type === 'transform') {
        for (const shape of shapes) {
            shape.clips.push(action.source);
            shape.points = shape.points.map(point => new Vek2(
                action.offset_x + point.x * action.scale_x,
                action.offset_y + point.y * action.scale_y
            ));
            shape.clips = shape.clips.map(clip => laso_transform_rect(clip, action));
            shape.clips.push(action.crop);
        }
    }
}
function laso_rebuild_mask(preview_action, update_bounds = true) {
    if (!laso) return;
    const shapes = [];
    for (let i = 0; i < laso_history_index; i++)
        laso_apply_vector_action(shapes, laso_history[i]);
    if (preview_action) laso_apply_vector_action(shapes, preview_action);

    const mask = laso_new_mask();
    const ctx = mask.getContext('2d');
    for (const shape of shapes) {
        if (shape.points.length < 3) continue;
        ctx.save();
        for (const clip of shape.clips) {
            ctx.beginPath();
            ctx.rect(clip.x, clip.y, clip.w, clip.h);
            ctx.clip();
        }
        ctx.globalCompositeOperation = shape.mode === 'sub' ? 'destination-out' : 'source-over';
        ctx.fillStyle = 'white';
        ctx.beginPath();
        laso_trace_closed_path(ctx, shape.points, shape.smooth);
        ctx.fill();
        ctx.restore();
    }
    laso.mask = mask;
    if (update_bounds) {
        laso.bounds = laso_mask_bounds(mask, drawing_mode === HIS_PENCIL);
        laso.selected = !!laso.bounds || !!(laso.is_dragging || laso.is_resizing);
        if (laso.bounds && !laso.is_dragging && !laso.is_resizing)
            laso.curr = new Rekt(laso.bounds.x, laso.bounds.y, laso.bounds.w, laso.bounds.h);
        else if (!laso.is_dragging && !laso.is_resizing)
            laso.curr = null;
    }
    if (laso.selected) laso_create_outline(mask);
    laso_render();
}
function laso_history_commit(action) {
    if (!laso) laso = laso_create();
    laso_history.length = laso_history_index;
    laso_history.push(action);
    laso_history_index++;
    laso_history_update_buttons();
    laso_rebuild_mask();
}
function laso_history_update_buttons() {
    butt_laso_und.classList.toggle('off', laso_history_index === 0);
    butt_laso_red.classList.toggle('off', laso_history_index >= laso_history.length);
}
function laso_history_update_ui() {
    laso_history_update_buttons();
    tips_laso_h1.classList.toggle('on', !!laso?.drawing);
    tips_laso_h2.classList.toggle('on', !!laso?.selected && !laso?.drawing);
    tips_laso_h3.classList.remove('on');
    rect_selected_buttons_toggle_off(!laso?.selected);
    laso_update_cursor();
}
function laso_history_undo() {
    if (laso?.is_dragging || laso?.is_resizing || !laso_history_index) return;
    if (!laso) laso = laso_create();
    laso_history_index--;
    laso_rebuild_mask();
    laso_history_update_ui();
}
function laso_history_redo() {
    if (laso?.is_dragging || laso?.is_resizing
        || laso_history_index >= laso_history.length) return;
    if (!laso) laso = laso_create();
    laso_history_index++;
    laso_rebuild_mask();
    laso_history_update_ui();
}
function laso_ensure_scratch_canvas(canvas, width, height) {
    if (!canvas) canvas = document.createElement('canvas');
    if (canvas.width < width) canvas.width = width;
    if (canvas.height < height) canvas.height = height;
    return canvas;
}
function laso_render_drawing_outline(points, smooth, operation) {
    let min_x = Infinity, min_y = Infinity, max_x = -Infinity, max_y = -Infinity;
    for (const point of points) {
        min_x = Math.min(min_x, point.x);
        min_y = Math.min(min_y, point.y);
        max_x = Math.max(max_x, point.x);
        max_y = Math.max(max_y, point.y);
    }
    if (operation !== 'set' && laso.selected && laso.bounds) {
        min_x = Math.min(min_x, laso.bounds.x);
        min_y = Math.min(min_y, laso.bounds.y);
        max_x = Math.max(max_x, laso.bounds.x + laso.bounds.w);
        max_y = Math.max(max_y, laso.bounds.y + laso.bounds.h);
    }

    const border_unit = Math.max(1, 1 / cw_scale);
    const padding = Math.ceil(border_unit + 1);
    const left = Math.max(0, Math.floor(min_x - padding));
    const top = Math.max(0, Math.floor(min_y - padding));
    const right = Math.min(cw_true_w, Math.ceil(max_x + padding));
    const bottom = Math.min(cw_true_h, Math.ceil(max_y + padding));
    const width = right - left, height = bottom - top;
    if (width <= 0 || height <= 0) return;

    const clear_width = Math.max(width, laso.drawing_preview_width) + padding * 2;
    const clear_height = Math.max(height, laso.drawing_preview_height) + padding * 2;
    laso.outline_work = laso_ensure_scratch_canvas(laso.outline_work, clear_width, clear_height);
    laso.drawing_work = laso_ensure_scratch_canvas(laso.drawing_work, clear_width, clear_height);
    const mask_ctx = laso.outline_work.getContext('2d');
    mask_ctx.globalCompositeOperation = 'source-over';
    mask_ctx.clearRect(0, 0, clear_width, clear_height);
    if (operation !== 'set' && laso.selected)
        mask_ctx.drawImage(laso.mask, left, top, width, height, 0, 0, width, height);
    mask_ctx.globalCompositeOperation = operation === 'sub' ? 'destination-out' : 'source-over';
    mask_ctx.save();
    mask_ctx.translate(-left, -top);
    mask_ctx.beginPath();
    laso_trace_closed_path(mask_ctx, points, smooth);
    mask_ctx.fillStyle = 'white';
    mask_ctx.fill();
    mask_ctx.restore();
    mask_ctx.globalCompositeOperation = 'source-over';
    if (drawing_mode === HIS_PENCIL) {
        const image_data = mask_ctx.getImageData(0, 0, width, height);
        for (let i = 3; i < image_data.data.length; i += 4)
            image_data.data[i] = image_data.data[i] >= 128 ? 255 : 0;
        mask_ctx.putImageData(image_data, 0, 0);
    }
    laso_make_outline(
        laso.outline_work, laso.drawing_work, width, height,
        left, top, clear_width, clear_height
    );
    cl_ctx.drawImage(laso.outline_work, 0, 0, width, height, left, top, width, height);
    laso.drawing_preview_width = width;
    laso.drawing_preview_height = height;
}
function laso_render_selection_border(points, smooth, color, offset, width, dash) {
    if (drawing_mode !== HIS_PENCIL) {
        cl_ctx.lineWidth = width;
        cl_ctx.setLineDash([dash, dash]);
        cl_ctx.lineDashOffset = offset;
        cl_ctx.strokeStyle = color;
        cl_ctx.beginPath();
        laso_trace_closed_path(cl_ctx, points, smooth);
        cl_ctx.stroke();
        return;
    }

    let canvas = laso.outline_work;
    if (!canvas || canvas.width !== canvas_laso.width || canvas.height !== canvas_laso.height)
        canvas = laso.outline_work = laso_new_mask();
    const ctx = canvas.getContext('2d');
    let min_x = Infinity, min_y = Infinity, max_x = -Infinity, max_y = -Infinity;
    for (const point of points) {
        min_x = Math.min(min_x, point.x);
        min_y = Math.min(min_y, point.y);
        max_x = Math.max(max_x, point.x);
        max_y = Math.max(max_y, point.y);
    }
    const padding = Math.ceil(width + 1);
    const x = Math.max(0, Math.floor(min_x - padding));
    const y = Math.max(0, Math.floor(min_y - padding));
    const right = Math.min(canvas.width, Math.ceil(max_x + padding));
    const bottom = Math.min(canvas.height, Math.ceil(max_y + padding));
    const w = right - x, h = bottom - y;
    if (w <= 0 || h <= 0) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(x, y, w, h);
    ctx.lineWidth = width;
    ctx.setLineDash([dash, dash]);
    ctx.lineDashOffset = offset;
    ctx.strokeStyle = color;
    ctx.beginPath();
    laso_trace_closed_path(ctx, points, smooth);
    ctx.stroke();
    const image_data = ctx.getImageData(x, y, w, h);
    for (let i = 3; i < image_data.data.length; i += 4)
        image_data.data[i] = image_data.data[i] >= 128 ? 255 : 0;
    ctx.putImageData(image_data, x, y);
    cl_ctx.drawImage(canvas, x, y, w, h, x, y, w, h);
}
function laso_render() {
    const image_rendering = drawing_mode === HIS_PENCIL ? 'pixelated' : '';
    if (canvas_laso.style.imageRendering !== image_rendering)
        canvas_laso.style.imageRendering = image_rendering;
    const transforming = laso?.selected && laso.transform_bounds
        && (laso.is_dragging || laso.is_resizing);
    if (transforming && laso.drawing?.operation !== 'set') {
        const previous = laso.preview_bounds ?? laso.transform_bounds;
        cl_ctx.clearRect(previous.x - 1, previous.y - 1, previous.w + 2, previous.h + 2);
        const source = laso.transform_bounds;
        const target = laso.curr;
        const previous_smoothing = cl_ctx.imageSmoothingEnabled;
        cl_ctx.imageSmoothingEnabled = drawing_mode !== HIS_PENCIL;
        cl_ctx.drawImage(
            laso.outline,
            source.x, source.y, source.w, source.h,
            target.x, target.y, target.w, target.h
        );
        cl_ctx.imageSmoothingEnabled = previous_smoothing;
        laso.preview_bounds = new Rekt(target.x, target.y, target.w, target.h);
    }
    else {
        cl_ctx.clearRect(0, 0, canvas_laso.width, canvas_laso.height);
        const drawing_has_outline = laso?.drawing?.points.length >= 3;
        if (laso?.selected && laso.drawing?.operation !== 'set' && !drawing_has_outline)
            cl_ctx.drawImage(laso.outline, 0, 0);
        if (laso)
            laso.preview_bounds = null;
    }
    if (laso?.drawing) {
        const { points, operation, smooth } = laso.drawing;
        if (points.length > 1) {
            cl_ctx.beginPath();
            laso_trace_closed_path(cl_ctx, points, smooth);
            cl_ctx.fillStyle = operation === 'sub'
                ? 'rgba(255, 48, 80, 0.22)'
                : 'rgba(0, 128, 255, 0.22)';
            cl_ctx.fill();
            if (points.length >= 3)
                laso_render_drawing_outline(points, smooth, operation);
            else {
                const border_unit = Math.max(1, 1 / cw_scale);
                laso_render_selection_border(
                    points, smooth, 'white', 0, border_unit, 4 * border_unit
                );
                laso_render_selection_border(
                    points, smooth, 'black', 4 * border_unit, border_unit, 4 * border_unit
                );
                cl_ctx.lineDashOffset = 0;
                cl_ctx.setLineDash([]);
            }
        }
    }
    laso_render_frame();
}
function laso_render_frame() {
    const visible = laso_mode === 'move' && !!laso?.selected;
    imgv_wrapper.classList.toggle('hide', !visible);
    imgv_sel.style.display = visible ? '' : 'none';
    if (!visible) return;
    imgv_sel.classList.remove('selecting');
    const frame = laso.curr ?? laso.bounds;
    imgv_sel.style.left   = `${frame.x}px`;
    imgv_sel.style.top    = `${frame.y}px`;
    imgv_sel.style.width  = `${frame.w}px`;
    imgv_sel.style.height = `${frame.h}px`;
}
function laso_point(e, clamp = true) {
    const p = getCanvasCursorXY(false, e);
    if (!clamp) return new Vek2(p.x, p.y);
    return new Vek2(
        math_clamp(0, cw_true_w, p.x),
        math_clamp(0, cw_true_h, p.y)
    );
}
function laso_move_start(e) {
    if (!laso?.selected) return;
    const handle = e.target.closest('.handle');
    const touch_move = e.pointerType === 'touch' && e.target === imgv_sel;
    if (!handle && laso_mode !== 'move' && !e.ctrlKey && !touch_move) return;
    laso.transform_bounds = new Rekt(laso.bounds.x, laso.bounds.y, laso.bounds.w, laso.bounds.h);
    laso.curr = new Rekt(laso.bounds.x, laso.bounds.y, laso.bounds.w, laso.bounds.h);
    laso.grabbed_handle = handle;
    laso.is_resizing = !!handle;
    laso.is_dragging = !handle;
    laso.mod_keep_ratio = e.shiftKey;
    laso.mod_drag_by_handle = e.ctrlKey;
    laso.mod_drag_canvas = e.altKey;
    if (handle) {
        tips_laso_h2.classList.remove('on');
        tips_laso_h3.classList.add('on');
        vp.dataset.cursor = handle.dataset.cursor;
        laso_save_drag_snapshot(e);
    }
    else {
        vp.classList.add('sel-dragging');
        laso_save_drag_snapshot(e);
    }
    if (laso.is_dragging && laso.mod_drag_canvas) {
        cw_drag_enable();
        cw_drag_start();
    }
}
function laso_save_drag_snapshot(e) {
    const cc = laso_point(e, !laso.is_dragging);
    laso.drag = new Vek2(cc.x - laso.curr.x, cc.y - laso.curr.y);
}
function laso_interact_drag(cc) {
    laso.curr.x = cc.x - laso.drag.x;
    laso.curr.y = cc.y - laso.drag.y;
}
function laso_interact_resize(cc, x, y, w, h) {
    return selection_interact_resize(laso, cc, x, y, w, h);
}
function laso_create_transform_action() {
    const source = laso.transform_bounds;
    const target = laso.curr;
    const scale_x = target.w / source.w;
    const scale_y = target.h / source.h;
    const offset_x = target.x - source.x * scale_x;
    const offset_y = target.y - source.y * scale_y;
    if (scale_x === 1 && scale_y === 1 && offset_x === 0 && offset_y === 0)
        return null;
    return {
        type: 'transform',
        source: { x: source.x, y: source.y, w: source.w, h: source.h },
        scale_x,
        scale_y,
        offset_x,
        offset_y,
        crop: { x: 0, y: 0, w: cw_true_w, h: cw_true_h },
    };
}
function laso_move_edit(e) {
    if (!laso || !(laso.is_dragging || laso.is_resizing)) return;
    if (laso.is_dragging && laso.mod_drag_canvas) return cw_drag();
    const cc = laso_point(e, !laso.is_dragging);
    if (laso.is_dragging) {
        laso_interact_drag(cc);
    }
    else {
        if (laso.mod_drag_by_handle) laso_interact_drag(cc);
        const { x, y, w, h } = laso.curr;
        laso.curr = laso_interact_resize(cc, x, y, w, h);
    }
    laso_render();
}
function laso_pointer_start(e) {
    if (tool_active !== tool_laso || e.button !== 0 || touch_gesture_active) return;
    laso_update_mode_buttons(e.altKey);
    if (laso_mode === 'move') {
        laso_move_start(e);
        return;
    }
    if (e.ctrlKey) {
        laso_move_start(e);
        return;
    }
    const point = laso_point(e);
    const operation = laso_effective_operation(e.altKey);
    laso_update_mode_buttons(e.altKey);
    if (operation === 'sub' && !laso?.selected) return;
    if (!laso) laso = laso_create();
    laso.drawing = { points: [point], operation, smooth: drawing_smooth };
    tips_laso_h1.classList.add('on');
    tips_laso_h2.classList.remove('on');
    butt_rect_no.classList.remove('off');
    laso_render();
}
function laso_pointer_move(e) {
    if (!laso || touch_gesture_active) return;
    if (laso.is_dragging || laso.is_resizing) {
        laso_move_edit(e);
    }
    else if (laso.drawing) {
        laso_update_drawing_operation(e.altKey);
        const point = laso_point(e);
        const previous = laso.drawing.points.at(-1);
        if (point.x === previous.x && point.y === previous.y) return;
        laso.drawing.points.push(point);
        laso_render();
    }
}
function laso_update_drawing_operation(alt_key) {
    if (!laso?.drawing) return;
    const operation = laso_effective_operation(alt_key);
    if (operation === 'move') return;
    if (laso.drawing.operation === operation) return;
    laso.drawing.operation = operation;
    laso_render();
}
function laso_pointer_end(e) {
    if (!laso) return;
    if (laso.is_dragging || laso.is_resizing) {
        laso_move_end(e);
        return;
    }
    if (laso.drawing) {
        laso_update_drawing_operation(e?.altKey);
        const { points, operation, smooth } = laso.drawing;
        laso.drawing = null;
        laso.drawing_preview_width = 0;
        laso.drawing_preview_height = 0;
        if (points.length >= 3) {
            laso_history_commit({
                type: 'path',
                mode: operation,
                smooth,
                points: points.map(point => ({ x: point.x, y: point.y })),
            });
        }
        laso_update_cursor(e?.ctrlKey);
        rect_selected_buttons_toggle_off(!laso.selected);
        tips_laso_h1.classList.remove('on');
        tips_laso_h2.classList.toggle('on', laso.selected);
        tips_laso_h3.classList.remove('on');
    }
    laso_update_mode_buttons(e?.altKey);
    laso_render();
}
function laso_move_end(e) {
    const dragging_canvas = laso.is_dragging && laso.mod_drag_canvas;
    if (laso.is_resizing) {
        let { x, y, w, h } = laso.curr;
        laso.curr.x = math_clamp(0, cw_true_w, x);
        laso.curr.y = math_clamp(0, cw_true_h, y);
        laso.curr.w = math_clamp(0, cw_true_w - laso.curr.x, w - laso.curr.x + x);
        laso.curr.h = math_clamp(0, cw_true_h - laso.curr.y, h - laso.curr.y + y);
    }
    const action = laso_create_transform_action();
    if (action) laso_history_commit(action);
    else laso_rebuild_mask();
    if (dragging_canvas) cw_drag_disable();
    laso.bounds = laso_mask_bounds(laso.mask);
    laso.transform_bounds = null;
    laso.is_dragging = false;
    laso.is_resizing = false;
    laso.selected = !!laso.bounds;
    laso.curr = laso.bounds && new Rekt(laso.bounds.x, laso.bounds.y, laso.bounds.w, laso.bounds.h);
    laso.grabbed_handle = null;
    vp.classList.remove('sel-dragging');
    laso_update_cursor(e?.ctrlKey);
    vp.dataset.cursor = '';
    tips_laso_h3.classList.remove('on');
    tips_laso_h2.classList.toggle('on', laso.selected);
    rect_selected_buttons_toggle_off(!laso.selected);
    laso_update_mode_buttons(e?.altKey);
    laso_render();
}
function laso_apply_mods(e) {
    if (tool_active === tool_laso && e.type === 'keydown' && e.code.startsWith('Alt'))
        e.preventDefault();
    laso_update_mode_buttons(e.altKey);
    if (!laso) return;
    laso_update_cursor(e.ctrlKey);
    if (laso.is_dragging || laso.is_resizing) {
        if (!laso.mod_drag_by_handle && e.ctrlKey && laso.is_resizing)
            laso_save_drag_snapshot();
        if (!laso.mod_drag_canvas && e.altKey) {
            if (laso.is_dragging) {
                cw_drag_enable();
                cw_drag_start();
            }
        }
        else if (laso.mod_drag_canvas && !e.altKey) {
            if (cw_draggable) cw_drag_disable();
            e.preventDefault();
        }
        laso.mod_keep_ratio = e.shiftKey;
        laso.mod_drag_by_handle = e.ctrlKey;
        laso.mod_drag_canvas = e.altKey;
        laso_move_edit(e);
    }
    if (e.code.startsWith('Alt'))
        laso_update_drawing_operation(e.altKey);
}
function laso_selection_canvas(mask = laso?.mask) {
    const bounds = laso_mask_bounds(mask);
    if (!bounds) return null;
    const canvas = document.createElement('canvas');
    canvas.width = bounds.w;
    canvas.height = bounds.h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(canvas_draw, bounds.x, bounds.y, bounds.w, bounds.h, 0, 0, bounds.w, bounds.h);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, -bounds.x, -bounds.y);
    ctx.globalCompositeOperation = 'source-over';
    return { canvas, bounds };
}
function laso_selection_copy() {
    const selection = laso_selection_canvas();
    if (selection) cd_copy_canvas_to_clipboard(selection.canvas, 'fx-copied-part');
}
function laso_fill_pixels(mask, fill_color) {
    const fill = document.createElement('canvas');
    fill.width = cw_true_w;
    fill.height = cw_true_h;
    const ctx = fill.getContext('2d');
    ctx.fillStyle = fill_color;
    ctx.fillRect(0, 0, cw_true_w, cw_true_h);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    cd_ctx.drawImage(fill, 0, 0);
}
function selection_write_canvas_history() {
    canvas_draw.toBlob(blob => {
        if (!blob) return show_error('Failed to save the selection change to history.', 'selection');
        history_write({ type: HIS_IMAGE, data: blob });
    }, 'image/webp', 0.95);
}
function laso_selection_paste_in_place(extract) {
    const selection = laso_selection_canvas();
    if (!selection) return;
    const mask = extract ? laso_clone_mask(laso.mask) : null;
    temp_fx(cw, 'fx-copied-part', 500);
    selection.canvas.toBlob(blob => {
        if (!blob) return show_error('Failed to create the laso selection image.', 'laso selection');
        if (extract) {
            laso_fill_pixels(mask, 'white');
            selection_write_canvas_history();
        }
        laso_cancel_selection();
        image_init(URL.createObjectURL(blob), () => {
            imgv.curr.x = selection.bounds.x;
            imgv.curr.y = selection.bounds.y;
            placing_image_RENDER();
            imgv_handles_restyle();
        });
    }, 'image/png');
}
function laso_selection_cut() {
    if (!laso?.selected) return;
    const mask = laso_clone_mask(laso.mask);
    laso_selection_copy();
    laso_fill_pixels(mask, 'white');
    selection_write_canvas_history();
    laso_cancel_selection();
}
function SETUP_LASO() {
    laso_history_update_buttons();
    butt_laso_add.onclick = e => laso_set_mode('add',  e.altKey, e.ctrlKey);
    butt_laso_sub.onclick = e => laso_set_mode('sub',  e.altKey, e.ctrlKey);
    butt_laso_set.onclick = e => laso_set_mode('set',  e.altKey, e.ctrlKey);
    butt_laso_mov.onclick = e => laso_set_mode('move', e.altKey, e.ctrlKey);
    butt_laso_und.onclick = laso_history_undo;
    butt_laso_red.onclick = laso_history_redo;
    document.addEventListener('keydown', e => {
        if (tool_active !== tool_laso || anyInp()) return;
        if      (key_is(e, 'z^as')) bind(e, butt_laso_red, laso_history_redo);
        else if (key_is(e, 'y^a' )) bind(e, butt_laso_red, laso_history_redo);
        else if (key_is(e, 'z^a' )) bind(e, butt_laso_und, laso_history_undo);
        else if (key_is(e, '1')) bind(e, butt_laso_add, () => laso_set_mode('add',  e.altKey, e.ctrlKey));
        else if (key_is(e, '2')) bind(e, butt_laso_sub, () => laso_set_mode('sub',  e.altKey, e.ctrlKey));
        else if (key_is(e, '3')) bind(e, butt_laso_set, () => laso_set_mode('set',  e.altKey, e.ctrlKey));
        else if (key_is(e, '4')) bind(e, butt_laso_mov, () => laso_set_mode('move', e.altKey, e.ctrlKey));
    });
    document.addEventListener('pointerdown',   laso_pointer_start);
    document.addEventListener('pointermove',   laso_pointer_move);
    document.addEventListener('pointerup',     laso_pointer_end);
    document.addEventListener('pointercancel', laso_pointer_end);
    document.addEventListener('keydown',       laso_apply_mods);
    document.addEventListener('keyup',         laso_apply_mods);
}

//#endregion

//#region COLOR PICKER

let cp = false;

function cp_start() {
    canvas_draw.classList.add('eyedropper');
    cp = true;
    cp_pick_from_canvas();
}
function cp_exit() {
    canvas_draw.classList.remove('eyedropper');
    cp = false;
}
function cp_pick_from_canvas() {
    if (cp) {
        const { x, y } = getCanvasCursorXY();
        const [r, g, b] = cd_ctx.getImageData(x, y, 1, 1).data;
        const hex = ((r << 16) + (g << 8) + b).toString(16).padStart(6, '0');
        input_color_update(input_cp_txt.value = '#' + hex);
    }
}
function cp_apply_color_and_exit(value) {
    if (cp) {
        cp_apply_color(value);
        cp_exit();
        fx_click(tool_draw);
        tool_activate(tool_draw);
    }
}
function cp_apply_color(value) {
    color = value;
    cp_color_inputs_update_both(color);
}
function cp_color_inputs_update_both(value) {
    input_color_update(value);
    input_cp_txt.value = value;
}
function input_color_update(value) {
    input_cp_col.value = value;
    input_cp_col.style.setProperty('--color', value);
}
function valid_color(input) {
    const style = new Option().style;
    style.color = input;
    if (style.color !== '') return input;
    return string_to_color(input);
}
function string_to_color(str) {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 33) ^ str.charCodeAt(i);
    }
    const rgb = hash >>> 0;
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >>  8) & 0xff;
    const b =  rgb        & 0xff;
    return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}
function invert_color() {
    let hex = input_cp_col.value.replace('#', '');
    if (hex.length === 3)
        hex = hex.split('').map(c => c + c).join('');
    const r = 255 - parseInt(hex.slice(0, 2), 16);
    const g = 255 - parseInt(hex.slice(2, 4), 16);
    const b = 255 - parseInt(hex.slice(4, 6), 16);
    const inverted = `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')}`;
    cp_apply_color(inverted)
}
function SETUP_COLOR_PICKER() {
    butt_cp_no.onclick = () => cp_apply_color_and_exit(color);
    butt_cp_ok.onclick = () => cp_apply_color_and_exit(input_cp_col.value);
    butt_inv_col.onclick = invert_color;
    input_cp_col.addEventListener('input',  () => cp_apply_color                (input_cp_col.value));
    input_cp_col.addEventListener('change', () => cp_apply_color_and_exit       (input_cp_col.value));
    input_cp_txt.addEventListener('input',  () => input_color_update(valid_color(input_cp_txt.value)));
    input_cp_txt.addEventListener('change', () => {
        cp_apply_color_and_exit(valid_color(input_cp_txt.value));
        input_cp_txt.blur();
    });
    inputs_color.addEventListener('submit', e => {
        const new_color = valid_color(input_cp_txt.value);
        fx_click(inputs_color, 3);
        cp
            ? cp_apply_color_and_exit(new_color)  // cp -> exit
            : cp_apply_color         (new_color); // drawing/…
        input_cp_txt.blur();
        e.preventDefault();
    });
    input_cp_txt.addEventListener('keydown', e => {
        if (key_is(e, 'Tab') || key_is(e, 'Enter')) {
            const new_color = valid_color(input_cp_txt.value);
            fx_click(inputs_color, 3);
            cp
                ? cp_apply_color_and_exit(new_color)  // cp -> exit
                : cp_apply_color         (new_color); // drawing/…
        }
        else if (key_is(e, 'Escape')) {
            fx_click(inputs_color, 2);
            cp_apply_color(color); // reset
        }
        else return;
        // leave input field
        input_cp_txt.blur();
        e.preventDefault();
    });
    input_cp_txt.addEventListener('blur', () => cp_apply_color(color)); // reset
    canvas_draw.addEventListener('pointermove', cp_pick_from_canvas);
    canvas_draw.addEventListener('click', () => cp_apply_color_and_exit(input_cp_col.value));
    document.addEventListener('keydown', e => {
        if (anySel()) return;
        if (cp || drawing_enabled) {
            if      (key_is(e, 'c^s')) fx_click(inputs_color, 1) || input_cp_txt.focus() || e.preventDefault();
            else if (key_is(e, 'x^s')) fx_click(inputs_color, 0) || input_cp_col.click();
            else if (key_is(e, 'v'  )) bind(e, butt_inv_col, invert_color);
        }
        if (cp && key_is(e, 'Escape')) cp_apply_color_and_exit(color); // esc -> exit cp
        if (cp && key_is(e, 'Tab'   )) cp_apply_color_and_exit(input_cp_col.value); // tab -> exit cp
    });
}
//#endregion

//#region DB

const DB_NAME = 'db_agartic', DB_VERSION = 2;

let db;

async function db_open() {
    if    (db) return db;
    return db = await new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = e => {
            const db = request.result;
            if (e.oldVersion === 0) {
                db.createObjectStore('state');
                db.createObjectStore('history');
                console.info('AGARTIC [DB MIGRATION] v0 -> v2');
            }
            if (e.oldVersion === 1) {
                const tx = request.transaction;
                const kv = tx.objectStore('kv');
                const state   = db.createObjectStore('state');
                const history = db.createObjectStore('history');
                const req_his = kv.get('history');
                const req_len = kv.get('history_len');
                req_len.onsuccess = () => state.put(req_len.result ?? 0, 'history_len');
                req_his.onsuccess = () => {
                    const old = req_his.result ?? [];
                    for (let i = 0; i < old.length; i++)
                        history.put(old[i], i);
                };
                db.deleteObjectStore('kv');
                console.info('AGARTIC [DB MIGRATION] v1 -> v2');
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror   = () => reject (request.error);
    });
}
async function db_get(store, key) {
    const db = await db_open();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(store, 'readonly');
        const request = tx.objectStore(store).get(key);
        request.onsuccess = () => resolve(request.result);
        request.onerror   = () => reject (request.error);
    });
}
async function db_set(store, key, value) {
    const db = await db_open();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(store, 'readwrite');
        const request = tx.objectStore(store).put(value, key);
        request.onsuccess = () => resolve();
        request.onerror   = () => reject (request.error);
    });
}
//#endregion

//#region DEBUG

const ci_ctx = canvas_info.getContext('2d');
const debug_points = [];

let DEBUG = false;

function debug_point_push(p, color) {
    debug_points.push({p, color});
}
function debug_point_at(p, color) {
    ci_ctx.fillStyle = color;
    ci_ctx.beginPath();
    ci_ctx.arc(p.x, p.y, 15 / 2, 0, 2 * Math.PI);
    ci_ctx.fill();
}
//#endregion

//#region HACKS

const mouse = { x: 0, y: 0 };
let touch_gesture_active = false;

function SETUP_HOOKS_PRE() {
    window.w = window.innerWidth;
    window.h = window.innerHeight;
    window.addEventListener('pointerenter', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { capture: true });
    window.addEventListener('pointermove', e => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { capture: true });
    panel_main.addEventListener('pointerdown', (e) => e.stopPropagation());
    panel_aux .addEventListener('pointerdown', (e) => e.stopPropagation());
}
function SETUP_HOOKS_POST() {
    window.addEventListener('resize', () => {
        window.w = window.innerWidth;
        window.h = window.innerHeight;
    });
    document.addEventListener('keydown', e => {
        // remove selection on Esc
        if (key_is(e, 'Escape') && anySel()) {
            const sel = window.getSelection();
            if   (sel && !sel.isCollapsed)
                return sel.removeAllRanges();
            const el = document.activeElement;
            if   (el_is_text_input(el))
                return el.selectionStart = el.selectionEnd = 0;
        }
        // prevent phantom selection on Ctrl+A
        if (key_is(e, 'a^c') && !anySel()) {
            e.preventDefault();
        }
    });
}
//#endregion

//#region UTILS

/** Shortcut syntax: <key>[^mods].
 * <br/> [cas] - required mods (Ctrl, Alt, Shift).
 * <br/> [CAS] -  allowed mods (Ctrl, Alt, Shift).
 */
function key_is(e, shortcut) {
    let [key, mods] = shortcut.split('^');
    if (key.length === 1) {
        const c = key.charCodeAt(0);
        if   (c >= 97 && c <= 122)
            key = 'Key' + String.fromCharCode(c - 32);
    }
    mods ??= '';
    return (e.code === key || key.length === 1 && e.key === key)
           && (mods.includes('C') || e. ctrlKey === mods.includes('c'))
           && (mods.includes('S') || e.shiftKey === mods.includes('s'))
           && (mods.includes('A') || e.  altKey === mods.includes('a'));
}
/** Usage: <pre>if (key_is(e, 's^c')) bind(e, butt_save, save);</pre> */
function bind(e, butt, logic) {
    e.preventDefault();
    fx_click(butt);
    logic();
}
function fx_click(butt, index) {
    const kbd = butt.getElementsByTagName('kbd')[index ?? 0];
    temp_fx(kbd, 'fx-clicked', 100);
}
function temp_fx(el, css_class, time) {
    el.classList.add(css_class);
    setTimeout(() => el.classList.remove(css_class), time);
}
function debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), delay);
    };
}
function input_active(el) {
    return document.activeElement === el && el.matches(':focus-visible');
}
function setup_yn_toggle(el_input, el_inputs, index) {
    el_input.addEventListener('focus', () => yn_toggle_active(el_inputs, true,  index));
    el_input.addEventListener('blur',  () => yn_toggle_active(el_inputs, false, index));
}
function yn_toggle_active(el_inputs, b, index) {
    const yn = el_inputs.getElementsByTagName('kbd');
    index ??= 0;
    yn[index + 1].classList.toggle('active', b);
    yn[index + 2].classList.toggle('active', b);
}

/** Check if anything is selected OR if any text input field is active. */
function anySel() {
    return !window.getSelection()?.isCollapsed || anyInp();
}
/** Check if any text input field is active. */
function anyInp() {
    return el_is_text_input(document.activeElement);
}
function el_is_text_input(el) {
    return  el && (
            el.isContentEditable
        ||  el.tagName === 'TEXTAREA'
        || (el.tagName === 'INPUT' && text_input_types.has(el.type)));
}
const text_input_types = new Set(['text', 'number']);

function math_clamp(min, max, value) {
    return Math.max(min, Math.min(max, value));
}
function math_rad_from_deg(deg) {
    return deg / 180 * Math.PI;
}
function math_rotate_point(p, pivot, rad) {
    const dx = p.x - pivot.x;
    const dy = p.y - pivot.y;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const x = pivot.x + dx * cos + dy * sin;
    const y = pivot.y - dx * sin + dy * cos;
    return { x, y };
}
function math_lerp(a, b, t) {
    return a * (1 - t) + b * t;
}
function math_avg(a, b) {
    return (a + b) * 0.5;
}

function Vek2(x, y) {
    this.x = x ?? 0;
    this.y = y ?? 0;
}
function Size(w, h) {
    this.w = w ?? 0;
    this.h = h ?? 0;
}
function Rekt(x, y, w, h) {
    this.x = x ?? 0;
    this.y = y ?? 0;
    this.w = w ?? 0;
    this.h = h ?? 0;
}
function vek2_mid_point(p1, p2) {
    return new Vek2(math_avg(p1.x, p2.x), math_avg(p1.y, p2.y));
}
function vek2_lerp(p1, p2, t) {
    return new Vek2(math_lerp(p1.x, p2.x, t), math_lerp(p1.y, p2.y, t));
}
function vek2_distance_square(p1, p2) {
    const dx = Math.abs(p2.x - p1.x);
    const dy = Math.abs(p2.y - p1.y);
    return dx * dx + dy * dy;
}
function vek2_round(p) {
    p.x = Math.round(p.x);
    p.y = Math.round(p.y);
}
//#endregion

//#region INIT
SETUP_HOOKS_PRE();
SETUP_ERROR_SCREEN();
{
    SETUP_HISTORY_SYNC();
    SETUP_HISTORY_CTL();
    SETUP_PANEL();
    SETUP_TOOLS();
    SETUP_CW();
    SETUP_CW_DRAG();
    SETUP_CW_ZOOM();
    SETUP_TOUCH();
    SETUP_DRAWING();
    SETUP_BRUSH_CURSOR();
    SETUP_IMAGE_SAVE();
    SETUP_IMAGE_COPY();
    SETUP_IMAGE_PASTE();
    SETUP_IMAGE_PLACING();
    SETUP_RECT();
    SETUP_LASO();
    SETUP_COLOR_PICKER();
}
SETUP_HOOKS_POST();
{
    load_prefs();
    cw_init_size();
    cp_color_inputs_update_both(color);
    load_tool();
    set_thickness(2, false);
    history_load();
}
//#endregion

// ← line count