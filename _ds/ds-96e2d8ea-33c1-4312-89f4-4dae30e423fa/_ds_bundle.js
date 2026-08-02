/* @ds-bundle: {"format":4,"namespace":"AmbassadorDesignSystem_96e2d8","components":[{"name":"BookingSheet","sourcePath":"components/booking/BookingSheet.jsx"},{"name":"DateChip","sourcePath":"components/booking/DateChip.jsx"},{"name":"FormatChip","sourcePath":"components/booking/FormatChip.jsx"},{"name":"Seat","sourcePath":"components/booking/Seat.jsx"},{"name":"SeatMap","sourcePath":"components/booking/SeatMap.jsx"},{"name":"ShowtimeChip","sourcePath":"components/booking/ShowtimeChip.jsx"},{"name":"TicketTypeRow","sourcePath":"components/booking/TicketTypeRow.jsx"},{"name":"CountBadge","sourcePath":"components/forms/CountBadge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"SectionTabs","sourcePath":"components/core/SectionTabs.jsx"},{"name":"StepProgress","sourcePath":"components/core/StepProgress.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"FieldBox","sourcePath":"components/forms/FieldBox.jsx"},{"name":"InvoiceOptions","sourcePath":"components/forms/InvoiceOptions.jsx"},{"name":"SpinBox","sourcePath":"components/forms/SpinBox.jsx"},{"name":"Icon","sourcePath":"components/icons/Icon.jsx"},{"name":"MinusIcon","sourcePath":"components/icons/MinusIcon.jsx"},{"name":"PlusIcon","sourcePath":"components/icons/PlusIcon.jsx"},{"name":"QuestionIcon","sourcePath":"components/icons/QuestionIcon.jsx"},{"name":"TicketIcon","sourcePath":"components/icons/TicketIcon.jsx"},{"name":"MovieCard","sourcePath":"components/media/MovieCard.jsx"},{"name":"MovieTicket","sourcePath":"components/media/MovieTicket.jsx"},{"name":"TicketStub","sourcePath":"components/media/TicketStub.jsx"},{"name":"AppHeader","sourcePath":"components/navigation/AppHeader.jsx"},{"name":"TabBar","sourcePath":"components/navigation/TabBar.jsx"}],"sourceHashes":{"components/booking/BookingSheet.jsx":"db0cd00524d5","components/booking/DateChip.jsx":"420701542288","components/booking/FormatChip.jsx":"d82c1eddd460","components/booking/Seat.jsx":"3f5b22ddaf07","components/booking/SeatMap.jsx":"1f24b04153bb","components/booking/ShowtimeChip.jsx":"98ff82db4493","components/booking/TicketTypeRow.jsx":"2ba0cdd68efc","components/core/Button.jsx":"0867712dc4b2","components/core/SectionTabs.jsx":"d0055cb09937","components/core/StepProgress.jsx":"7917cc1cec85","components/core/Tag.jsx":"de21fc92d539","components/forms/CountBadge.jsx":"1394c0c53626","components/forms/FieldBox.jsx":"30d39246efc4","components/forms/InvoiceOptions.jsx":"4727215b17d2","components/forms/SpinBox.jsx":"820694c58b91","components/icons/Icon.jsx":"8a222ed1d1da","components/icons/MinusIcon.jsx":"75dcac201b11","components/icons/PlusIcon.jsx":"9fd5d79d7265","components/icons/QuestionIcon.jsx":"8041ad29cd12","components/icons/TicketIcon.jsx":"ed765614df20","components/icons/icon-data.js":"6331e54d0217","components/media/MovieCard.jsx":"d2bba1bea745","components/media/MovieTicket.jsx":"485d916bd5c9","components/media/TicketStub.jsx":"8944d5a8ff82","components/navigation/AppHeader.jsx":"1d18a99a91ab","components/navigation/TabBar.jsx":"f08e7652c5bf","ui_kits/mobile-app/screens.jsx":"284f412a5495"},"inlinedExternals":[],"unexposedExports":[{"name":"iconNames","sourcePath":"components/icons/Icon.jsx"}]} */

(() => {

const __ds_ns = (window.AmbassadorDesignSystem_96e2d8 = window.AmbassadorDesignSystem_96e2d8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/booking/DateChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 日期 — 78x78 date tile in the showtime sheet. */
function DateChip({
  date = '4/10',
  day = '當日',
  selected = false,
  onClick,
  style,
  ...rest
}) {
  const tone = selected ? 'var(--text-accent)' : 'var(--text-default)';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button"
  }, rest, {
    onClick: onClick,
    style: {
      width: 78,
      height: 78,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-card)',
      border: 0,
      cursor: 'pointer',
      boxShadow: selected ? 'var(--ring-2-selected)' : 'var(--ring-1)',
      padding: 12,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      fontFamily: 'var(--font-tc)',
      color: tone,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 20,
      lineHeight: 1
    }
  }, date), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      lineHeight: 1.2
    }
  }, day));
}
Object.assign(__ds_scope, { DateChip, __ds_default_components_booking_DateChip_1cnbdjo: DateChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/DateChip.jsx", error: String((e && e.message) || e) }); }

// components/booking/FormatChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 版本 — screening format (數位 / D-Box / IMAX...). */
function FormatChip({
  children = '數位',
  selected = false,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button"
  }, rest, {
    onClick: onClick,
    style: {
      height: 48,
      width: 'fit-content',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-card)',
      border: 0,
      cursor: 'pointer',
      boxShadow: selected ? 'var(--ring-2-selected)' : 'var(--ring-1)',
      padding: '16px 12px',
      boxSizing: 'border-box',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      fontFamily: 'var(--font-tc)',
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1,
      whiteSpace: 'nowrap',
      color: selected ? 'var(--text-accent)' : 'var(--text-default)',
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { FormatChip, __ds_default_components_booking_FormatChip_55td27: FormatChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/FormatChip.jsx", error: String((e && e.message) || e) }); }

// components/booking/Seat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Seat — the auditorium seat glyph. Two sizes x three states, verbatim from
   the source's 6 variants. */
const FILL = {
  available: 'var(--seat-available)',
  taken: 'var(--seat-taken)',
  selected: 'var(--seat-selected)'
};
function Seat({
  size = 'sm',
  state = 'available',
  onClick,
  label,
  style,
  ...rest
}) {
  const color = FILL[state] || FILL.available;
  const lg = size === 'lg';
  const box = lg ? {
    width: 44,
    height: 44
  } : {
    width: 31,
    height: 22
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    role: onClick ? 'button' : undefined,
    "aria-label": label,
    onClick: state === 'taken' ? undefined : onClick,
    style: {
      position: 'relative',
      ...box,
      color,
      cursor: onClick && state !== 'taken' ? 'pointer' : 'default',
      ...style
    }
  }), lg ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    width: 44,
    height: 30,
    viewBox: "0 0 44 30",
    fill: "none",
    style: {
      position: 'absolute',
      left: 0,
      top: 7
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 2a2 2 0 0 1 2-2h4.8a2 2 0 0 1 2 2v17a2 2 0 0 0 2 2h22.4a2 2 0 0 0 2-2V2a2 2 0 0 1 2-2H42a2 2 0 0 1 2 2v23a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5V2Z",
    fill: "currentColor"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 24,
    height: 22,
    viewBox: "0 0 24 22",
    fill: "none",
    style: {
      position: 'absolute',
      left: 10,
      top: 3
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 3a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v18a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V3Z",
    fill: "currentColor"
  }))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    width: 30,
    height: 20,
    viewBox: "0 0 30 20",
    fill: "none",
    style: {
      position: 'absolute',
      left: 0,
      top: 3
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v13a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5V2Z",
    fill: "currentColor"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 7,
      top: 0,
      width: 16,
      height: 15,
      borderRadius: 'var(--radius-seat-back)',
      background: 'currentColor'
    }
  })));
}
Object.assign(__ds_scope, { Seat, __ds_default_components_booking_Seat_vg4qfz: Seat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/Seat.jsx", error: String((e && e.message) || e) }); }

// components/booking/ShowtimeChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 場次 — one screening. Time on top, auditorium + seat count underneath. */
function ShowtimeChip({
  time = '10:50',
  hall = '1廳 145席',
  selected = false,
  onClick,
  style,
  ...rest
}) {
  const tone = selected ? 'var(--text-accent)' : 'var(--text-default)';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button"
  }, rest, {
    onClick: onClick,
    style: {
      height: 68,
      width: 'fit-content',
      minWidth: 91,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--surface-card)',
      border: 0,
      cursor: 'pointer',
      boxShadow: selected ? 'var(--ring-2-selected)' : 'var(--ring-1)',
      padding: 12,
      boxSizing: 'border-box',
      display: 'inline-flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      fontFamily: 'var(--font-tc)',
      color: tone,
      whiteSpace: 'nowrap',
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 20,
      lineHeight: 1.2
    }
  }, time), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 14,
      lineHeight: 1.2
    }
  }, hall));
}
Object.assign(__ds_scope, { ShowtimeChip, __ds_default_components_booking_ShowtimeChip_5z6oxy: ShowtimeChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/ShowtimeChip.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 下一步 — the flow's primary action bar. 353x(16px 40px) at radius 5,
   Noto Sans TC Bold 20/1. Five variants, exactly as the source defines them. */
const VARIANTS = {
  book: {
    background: 'var(--brand)',
    color: 'var(--brand-fg)',
    boxShadow: 'none',
    justifyContent: 'center',
    gap: 10
  },
  next: {
    background: 'var(--brand)',
    color: 'var(--amb-white)',
    boxShadow: 'var(--ring-1-brand)',
    justifyContent: 'space-between',
    gap: 0
  },
  disabled: {
    background: 'var(--action-disabled)',
    color: 'var(--amb-white)',
    boxShadow: 'none',
    justifyContent: 'space-between',
    gap: 0
  },
  credit: {
    background: 'transparent',
    color: 'var(--text-accent)',
    boxShadow: 'var(--ring-2-selected)',
    justifyContent: 'space-between',
    gap: 0
  },
  cancel: {
    background: 'transparent',
    color: 'var(--text-default)',
    boxShadow: 'var(--ring-1)',
    justifyContent: 'center',
    gap: 10
  }
};
function Button({
  variant = 'book',
  children,
  fullWidth = true,
  disabled,
  onClick,
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.book;
  const inert = disabled || variant === 'disabled';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button"
  }, rest, {
    disabled: inert,
    onClick: inert ? undefined : onClick,
    style: {
      width: fullWidth ? '100%' : 353,
      maxWidth: 353,
      border: 0,
      borderRadius: 'var(--radius-sm)',
      padding: '16px 40px',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      fontFamily: 'var(--font-tc)',
      fontWeight: 700,
      fontSize: 20,
      lineHeight: 1,
      cursor: inert ? 'default' : 'pointer',
      transition: 'filter .15s ease, opacity .15s ease',
      ...v,
      ...style
    },
    onMouseDown: e => {
      if (!inert) e.currentTarget.style.filter = 'brightness(.88)';
    },
    onMouseUp: e => {
      e.currentTarget.style.filter = '';
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = '';
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'center',
      whiteSpace: 'nowrap'
    }
  }, children));
}
Object.assign(__ds_scope, { Button, __ds_default_components_core_Button_51d4zy: Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionTabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 條列 — the home screen's four-way section switch. 393x44 on the app
   background, hairline dividers between items, active item white. */
function SectionTabs({
  items = ['現正熱映', '即將上映', '國賓60', '場次查詢'],
  active = 0,
  onSelect,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: '100%',
      height: 44,
      background: 'var(--surface-app)',
      display: 'flex',
      alignItems: 'center',
      ...style
    }
  }), items.map((label, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: label
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1,
      height: 18,
      background: 'var(--text-muted)',
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => onSelect && onSelect(i),
    style: {
      flex: 1,
      border: 0,
      background: 'transparent',
      padding: 0,
      cursor: 'pointer',
      fontFamily: 'var(--font-tc)',
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1,
      textAlign: 'center',
      whiteSpace: 'nowrap',
      color: i === active ? 'var(--text-strong)' : 'var(--text-muted)'
    }
  }, label))));
}
Object.assign(__ds_scope, { SectionTabs, __ds_default_components_core_SectionTabs_1dt43gx: SectionTabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionTabs.jsx", error: String((e && e.message) || e) }); }

// components/core/StepProgress.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 流程 — the four-stop booking rail. 207x25 at source size; the rail width and
   the four fill lengths are transcribed verbatim from the .fig. */
const SOURCE_FILL = [78, 103, 155, 103];
function StepProgress({
  steps = ['座位', '票種', '餐點', '明細'],
  current = 0,
  width = 207,
  style,
  ...rest
}) {
  const scale = width / 207;
  const start = 26 * scale;
  const span = 155 * scale;
  const fill = (steps.length === 4 ? SOURCE_FILL[current] : 155 * (current + 1) / (steps.length - 1)) * scale;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: 'relative',
      width,
      height: 25,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: start,
      top: 3,
      width: span,
      height: 2,
      background: 'var(--text-muted)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: start,
      top: 3,
      width: Math.min(fill, span),
      height: 2,
      background: 'var(--accent)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: -2,
      width: '100%',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center'
    }
  }, steps.map((label, i) => {
    const on = i <= current;
    return /*#__PURE__*/React.createElement("div", {
      key: label,
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 10,
        height: 10,
        borderRadius: '50%',
        background: on ? 'var(--accent)' : 'var(--text-muted)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-tc)',
        fontWeight: 400,
        fontSize: 16,
        lineHeight: 1.5,
        letterSpacing: '0.04em',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        color: on ? 'var(--text-accent)' : 'var(--text-muted)'
      }
    }, label));
  })));
}
Object.assign(__ds_scope, { StepProgress, __ds_default_components_core_StepProgress_refhf: StepProgress });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StepProgress.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 標籤 — pill metadata chip. 1px grey ring, no fill, Noto Sans TC 400 14/1.2. */
function Tag({
  children,
  tone = 'default',
  style,
  ...rest
}) {
  const color = tone === 'accent' ? 'var(--text-accent)' : 'var(--text-default)';
  const ring = tone === 'accent' ? 'inset 0 0 0 1px var(--border-selected)' : 'var(--ring-1)';
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      width: 'fit-content',
      borderRadius: 'var(--radius-full)',
      boxShadow: ring,
      padding: '4px 12px',
      fontFamily: 'var(--font-tc)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      color,
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Tag, __ds_default_components_core_Tag_1gfzecu: Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/CountBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 票數 — 40x40 counter tile. Grey at zero, magenta once the line has stock. */
function CountBadge({
  count = 0,
  active,
  style,
  ...rest
}) {
  const on = active ?? count > 0;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-md)',
      background: on ? 'var(--brand)' : 'var(--action-disabled)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '5px 10px',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-latin)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.2,
      color: 'var(--amb-white)',
      ...style
    }
  }), count);
}
Object.assign(__ds_scope, { CountBadge, __ds_default_components_forms_CountBadge_1vxxbvw: CountBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/CountBadge.jsx", error: String((e && e.message) || e) }); }

// components/forms/InvoiceOptions.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 發票 — the three-way invoice choice: donate / carrier / paper. */
function InvoiceOptions({
  options = ['捐贈', '歸戶', '紙本'],
  value,
  onChange,
  fill = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center',
      width: fill ? '100%' : 'fit-content',
      ...style
    }
  }), options.map(label => {
    const on = label === value;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      type: "button",
      onClick: () => onChange && onChange(label),
      style: {
        flex: fill ? 1 : '0 0 auto',
        width: fill ? 'auto' : 80,
        border: 0,
        borderRadius: 'var(--radius-sm)',
        padding: 12,
        cursor: 'pointer',
        background: on ? 'transparent' : 'var(--surface-app)',
        boxShadow: on ? 'var(--ring-2-selected)' : 'var(--ring-1)',
        color: on ? 'var(--text-accent)' : 'var(--text-default)',
        fontFamily: 'var(--font-tc)',
        fontWeight: 700,
        fontSize: 16,
        lineHeight: 1,
        whiteSpace: 'nowrap'
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { InvoiceOptions, __ds_default_components_forms_InvoiceOptions_17c26bt: InvoiceOptions });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/InvoiceOptions.jsx", error: String((e && e.message) || e) }); }

// components/icons/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Glyphs exported verbatim from the source .fig (assets/icons/*.svg).
   viewBox and path data are the file's own; every path paints in currentColor.
   'pin' and 'pin-small' are the two multi-path location marks, composed with the
   same nesting offsets the file uses. */
const GLYPHS = {
  "home": {
    "viewBox": "0 0 20 18.810",
    "w": 20,
    "h": 18.81,
    "body": "<path d=\"M 20 9.318 L 19.5 9.314 L 19.5 9.318 L 20 9.318 Z M 19.508 8.247 L 19.836 7.871 L 19.835 7.87 L 19.508 8.247 Z M 10 0 L 10.328 -0.378 C 10.14 -0.541 9.86 -0.541 9.672 -0.378 L 10 0 Z M 0.492 8.247 L 0.165 7.87 L 0.164 7.871 L 0.492 8.247 Z M 0 9.318 L 0.5 9.318 L 0.5 9.315 L 0 9.318 Z M 19.549 18.386 L 19.207 18.022 L 19.207 18.022 L 19.549 18.386 Z M 20 9.318 L 20.5 9.322 C 20.502 9.047 20.443 8.775 20.328 8.525 L 19.874 8.734 L 19.419 8.943 C 19.474 9.061 19.501 9.188 19.5 9.314 L 20 9.318 Z M 19.874 8.734 L 20.328 8.525 C 20.213 8.275 20.045 8.052 19.836 7.871 L 19.508 8.247 L 19.179 8.624 C 19.284 8.715 19.365 8.824 19.419 8.943 L 19.874 8.734 Z M 19.508 8.247 L 19.835 7.87 L 10.328 -0.378 L 10 0 L 9.672 0.378 L 19.18 8.625 L 19.508 8.247 Z M 10 0 L 9.672 -0.378 L 0.165 7.87 L 0.492 8.247 L 0.82 8.625 L 10.328 0.378 L 10 0 Z M 0.492 8.247 L 0.164 7.871 C -0.045 8.052 -0.213 8.275 -0.328 8.525 L 0.126 8.734 L 0.581 8.943 C 0.635 8.824 0.716 8.715 0.821 8.624 L 0.492 8.247 Z M 0.126 8.734 L -0.328 8.525 C -0.443 8.775 -0.502 9.047 -0.5 9.322 L 0 9.318 L 0.5 9.315 C 0.499 9.188 0.526 9.061 0.581 8.943 L 0.126 8.734 Z M 0 9.318 L -0.5 9.318 L -0.5 17.363 L 0 17.363 L 0.5 17.363 L 0.5 9.318 L 0 9.318 Z M 0 17.363 L -0.5 17.363 C -0.5 17.889 -0.277 18.388 0.108 18.75 L 0.451 18.386 L 0.793 18.022 C 0.602 17.842 0.5 17.604 0.5 17.363 L 0 17.363 Z M 0.451 18.386 L 0.108 18.75 C 0.492 19.112 1.007 19.31 1.538 19.31 L 1.538 18.81 L 1.538 18.31 C 1.254 18.31 0.986 18.203 0.793 18.022 L 0.451 18.386 Z M 1.538 18.81 L 1.538 19.31 L 18.462 19.31 L 18.462 18.81 L 18.462 18.31 L 1.538 18.31 L 1.538 18.81 Z M 18.462 18.81 L 18.462 19.31 C 18.993 19.31 19.508 19.112 19.892 18.75 L 19.549 18.386 L 19.207 18.022 C 19.014 18.203 18.746 18.31 18.462 18.31 L 18.462 18.81 Z M 19.549 18.386 L 19.892 18.75 C 20.277 18.388 20.5 17.889 20.5 17.363 L 20 17.363 L 19.5 17.363 C 19.5 17.604 19.399 17.842 19.207 18.022 L 19.549 18.386 Z M 20 17.363 L 20.5 17.363 L 20.5 9.318 L 20 9.318 L 19.5 9.318 L 19.5 17.363 L 20 17.363 Z\" fill=\"currentColor\"></path>"
  },
  "tickets-back": {
    "viewBox": "0 0 16.154 16.310",
    "w": 16.154,
    "h": 16.31,
    "body": "<path d=\"M 14.615 0 L 14.615 -0.5 L 1.538 -0.5 L 1.538 0 L 1.538 0.5 L 14.615 0.5 L 14.615 0 Z M 1.538 0 L 1.538 -0.5 C 0.408 -0.5 -0.5 0.424 -0.5 1.553 L 0 1.553 L 0.5 1.553 C 0.5 0.967 0.969 0.5 1.538 0.5 L 1.538 0 Z M 0 1.553 L -0.5 1.553 L -0.5 14.756 L 0 14.756 L 0.5 14.756 L 0.5 1.553 L 0 1.553 Z M 0 14.756 L -0.5 14.756 C -0.5 15.886 0.408 16.81 1.538 16.81 L 1.538 16.31 L 1.538 15.81 C 0.969 15.81 0.5 15.343 0.5 14.756 L 0 14.756 Z M 1.538 16.31 L 1.538 16.81 L 14.615 16.81 L 14.615 16.31 L 14.615 15.81 L 1.538 15.81 L 1.538 16.31 Z M 14.615 16.31 L 14.615 16.81 C 15.746 16.81 16.654 15.886 16.654 14.756 L 16.154 14.756 L 15.654 14.756 C 15.654 15.343 15.184 15.81 14.615 15.81 L 14.615 16.31 Z M 16.154 14.756 L 16.654 14.756 L 16.654 1.553 L 16.154 1.553 L 15.654 1.553 L 15.654 14.756 L 16.154 14.756 Z M 16.154 1.553 L 16.654 1.553 C 16.654 0.424 15.746 -0.5 14.615 -0.5 L 14.615 0 L 14.615 0.5 C 15.184 0.5 15.654 0.967 15.654 1.553 L 16.154 1.553 Z\" fill=\"currentColor\"></path>"
  },
  "tickets-front": {
    "viewBox": "0 0 15.385 15.533",
    "w": 15.385,
    "h": 15.533,
    "body": "<path d=\"M 15.885 0 C 15.885 -0.276 15.661 -0.5 15.385 -0.5 C 15.108 -0.5 14.885 -0.276 14.885 0 L 15.385 0 L 15.885 0 Z M 0 15.033 C -0.276 15.033 -0.5 15.257 -0.5 15.533 C -0.5 15.809 -0.276 16.033 0 16.033 L 0 15.533 L 0 15.033 Z M 15.385 0 L 14.885 0 L 14.885 13.98 L 15.385 13.98 L 15.885 13.98 L 15.885 0 L 15.385 0 Z M 15.385 13.98 L 14.885 13.98 C 14.885 14.261 14.774 14.529 14.579 14.726 L 14.934 15.078 L 15.289 15.43 C 15.671 15.045 15.885 14.523 15.885 13.98 L 15.385 13.98 Z M 14.934 15.078 L 14.579 14.726 C 14.384 14.923 14.12 15.033 13.846 15.033 L 13.846 15.533 L 13.846 16.033 C 14.388 16.033 14.907 15.815 15.289 15.43 L 14.934 15.078 Z M 13.846 15.533 L 13.846 15.033 L 0 15.033 L 0 15.533 L 0 16.033 L 13.846 16.033 L 13.846 15.533 Z\" fill=\"currentColor\"></path>"
  },
  "search": {
    "viewBox": "0 0 23 23",
    "w": 23,
    "h": 23,
    "body": "<path d=\"M 22.293 23.707 C 22.683 24.098 23.317 24.098 23.707 23.707 C 24.098 23.317 24.098 22.683 23.707 22.293 L 23 23 L 22.293 23.707 Z M 10.222 20.444 L 10.222 19.444 C 5.129 19.444 1 15.316 1 10.222 L 0 10.222 L -1 10.222 C -1 16.42 4.024 21.444 10.222 21.444 L 10.222 20.444 Z M 0 10.222 L 1 10.222 C 1 5.129 5.129 1 10.222 1 L 10.222 0 L 10.222 -1 C 4.024 -1 -1 4.024 -1 10.222 L 0 10.222 Z M 10.222 0 L 10.222 1 C 15.316 1 19.444 5.129 19.444 10.222 L 20.444 10.222 L 21.444 10.222 C 21.444 4.024 16.42 -1 10.222 -1 L 10.222 0 Z M 20.444 10.222 L 19.444 10.222 C 19.444 12.769 18.413 15.073 16.743 16.743 L 17.45 17.45 L 18.158 18.158 C 20.187 16.128 21.444 13.321 21.444 10.222 L 20.444 10.222 Z M 17.45 17.45 L 16.743 16.743 C 15.073 18.413 12.769 19.444 10.222 19.444 L 10.222 20.444 L 10.222 21.444 C 13.321 21.444 16.128 20.187 18.158 18.158 L 17.45 17.45 Z M 17.45 17.45 L 16.743 18.158 L 22.293 23.707 L 23 23 L 23.707 22.293 L 18.158 16.743 L 17.45 17.45 Z\" fill=\"currentColor\"></path>"
  },
  "heart": {
    "viewBox": "0 0 26 23",
    "w": 26,
    "h": 23,
    "body": "<path d=\"M 23.77 12.579 L 23.074 11.86 L 23.074 11.86 L 23.77 12.579 Z M 2.23 12.579 L 2.926 11.86 L 2.23 12.579 Z M 2.23 2.158 L 1.535 1.44 L 2.23 2.158 Z M 13 2.158 L 12.305 2.877 C 12.692 3.252 13.308 3.252 13.695 2.877 L 13 2.158 Z M 23.77 2.158 L 24.465 1.44 L 23.77 2.158 Z M 14.391 21.654 L 13.695 20.936 L 14.391 21.654 Z M 11.609 21.654 L 10.914 22.373 L 11.609 21.654 Z M 23.77 12.579 L 23.074 11.86 L 13.695 20.936 L 14.391 21.654 L 15.086 22.373 L 24.465 13.298 L 23.77 12.579 Z M 11.609 21.654 L 12.305 20.936 L 2.926 11.86 L 2.23 12.579 L 1.535 13.298 L 10.914 22.373 L 11.609 21.654 Z M 2.23 2.158 L 1.535 1.44 C -1.845 4.71 -1.845 10.027 1.535 13.298 L 2.23 12.579 L 2.926 11.86 C 0.358 9.376 0.358 5.362 2.926 2.877 L 2.23 2.158 Z M 13 2.158 L 13.695 1.44 C 10.334 -1.813 4.897 -1.813 1.535 1.44 L 2.23 2.158 L 2.926 2.877 C 5.512 0.374 9.718 0.374 12.305 2.877 L 13 2.158 Z M 23.77 2.158 L 24.465 1.44 C 21.103 -1.813 15.666 -1.813 12.305 1.44 L 13 2.158 L 13.695 2.877 C 16.282 0.374 20.488 0.374 23.074 2.877 L 23.77 2.158 Z M 23.77 12.579 L 24.465 13.298 C 27.845 10.027 27.845 4.71 24.465 1.44 L 23.77 2.158 L 23.074 2.877 C 25.642 5.362 25.642 9.376 23.074 11.86 L 23.77 12.579 Z M 14.391 21.654 L 13.695 20.936 C 13.308 21.311 12.692 21.311 12.305 20.936 L 11.609 21.654 L 10.914 22.373 C 12.077 23.498 13.923 23.498 15.086 22.373 L 14.391 21.654 Z\" fill=\"currentColor\"></path>"
  },
  "brand-ticket": {
    "viewBox": "0 0 23.143 18",
    "w": 23.143,
    "h": 18,
    "body": "<path d=\"M 0 6.429 L -1 6.429 C -1 6.981 -0.552 7.429 0 7.429 L 0 6.429 Z M 0 11.571 L 0 10.571 C -0.552 10.571 -1 11.019 -1 11.571 L 0 11.571 Z M 23.143 6.429 L 23.143 7.429 C 23.695 7.429 24.143 6.981 24.143 6.429 L 23.143 6.429 Z M 23.143 11.571 L 24.143 11.571 C 24.143 11.019 23.695 10.571 23.143 10.571 L 23.143 11.571 Z M 2 0 L 2 1 L 9 1 L 9 0 L 9 -1 L 2 -1 L 2 0 Z M 9 0 L 9 1 L 21.143 1 L 21.143 0 L 21.143 -1 L 9 -1 L 9 0 Z M 21.143 18 L 21.143 17 L 9 17 L 9 18 L 9 19 L 21.143 19 L 21.143 18 Z M 9 18 L 9 17 L 2 17 L 2 18 L 2 19 L 9 19 L 9 18 Z M 9 0 L 8 0 L 8 18 L 9 18 L 10 18 L 10 0 L 9 0 Z M 1.818 7.182 L 1.111 7.889 C 1.725 8.503 1.725 9.497 1.111 10.111 L 1.818 10.818 L 2.525 11.525 C 3.92 10.131 3.92 7.869 2.525 6.475 L 1.818 7.182 Z M 21.325 10.818 L 22.032 10.111 C 21.418 9.497 21.418 8.503 22.032 7.889 L 21.325 7.182 L 20.617 6.475 C 19.223 7.869 19.223 10.131 20.617 11.525 L 21.325 10.818 Z M 0 6.429 L 0 7.429 C 0.404 7.429 0.804 7.582 1.111 7.889 L 1.818 7.182 L 2.525 6.475 C 1.828 5.777 0.912 5.429 0 5.429 L 0 6.429 Z M 0 6.429 L 1 6.429 L 1 2 L 0 2 L -1 2 L -1 6.429 L 0 6.429 Z M 0 16 L 1 16 L 1 11.571 L 0 11.571 L -1 11.571 L -1 16 L 0 16 Z M 1.818 10.818 L 1.111 10.111 C 0.804 10.418 0.404 10.571 0 10.571 L 0 11.571 L 0 12.571 C 0.912 12.571 1.828 12.223 2.525 11.525 L 1.818 10.818 Z M 21.325 7.182 L 22.032 7.889 C 22.339 7.582 22.739 7.429 23.143 7.429 L 23.143 6.429 L 23.143 5.429 C 22.23 5.429 21.315 5.777 20.617 6.475 L 21.325 7.182 Z M 23.143 2 L 22.143 2 L 22.143 6.429 L 23.143 6.429 L 24.143 6.429 L 24.143 2 L 23.143 2 Z M 23.143 11.571 L 22.143 11.571 C 22.143 11.574 22.143 11.576 22.143 11.578 C 22.143 11.58 22.143 11.582 22.143 11.584 C 22.143 11.586 22.143 11.589 22.143 11.591 C 22.143 11.593 22.143 11.595 22.143 11.597 C 22.143 11.599 22.143 11.601 22.143 11.604 C 22.143 11.606 22.143 11.608 22.143 11.61 C 22.143 11.612 22.143 11.614 22.143 11.617 C 22.143 11.619 22.143 11.621 22.143 11.623 C 22.143 11.625 22.143 11.627 22.143 11.63 C 22.143 11.632 22.143 11.634 22.143 11.636 C 22.143 11.638 22.143 11.64 22.143 11.643 C 22.143 11.645 22.143 11.647 22.143 11.649 C 22.143 11.651 22.143 11.654 22.143 11.656 C 22.143 11.658 22.143 11.66 22.143 11.662 C 22.143 11.665 22.143 11.667 22.143 11.669 C 22.143 11.671 22.143 11.673 22.143 11.676 C 22.143 11.678 22.143 11.68 22.143 11.682 C 22.143 11.684 22.143 11.687 22.143 11.689 C 22.143 11.691 22.143 11.693 22.143 11.696 C 22.143 11.698 22.143 11.7 22.143 11.702 C 22.143 11.704 22.143 11.707 22.143 11.709 C 22.143 11.711 22.143 11.713 22.143 11.716 C 22.143 11.718 22.143 11.72 22.143 11.722 C 22.143 11.725 22.143 11.727 22.143 11.729 C 22.143 11.731 22.143 11.734 22.143 11.736 C 22.143 11.738 22.143 11.74 22.143 11.743 C 22.143 11.745 22.143 11.747 22.143 11.749 C 22.143 11.752 22.143 11.754 22.143 11.756 C 22.143 11.758 22.143 11.761 22.143 11.763 C 22.143 11.765 22.143 11.767 22.143 11.77 C 22.143 11.772 22.143 11.774 22.143 11.777 C 22.143 11.779 22.143 11.781 22.143 11.783 C 22.143 11.786 22.143 11.788 22.143 11.79 C 22.143 11.792 22.143 11.795 22.143 11.797 C 22.143 11.799 22.143 11.802 22.143 11.804 C 22.143 11.806 22.143 11.809 22.143 11.811 C 22.143 11.813 22.143 11.815 22.143 11.818 C 22.143 11.82 22.143 11.822 22.143 11.825 C 22.143 11.827 22.143 11.829 22.143 11.832 C 22.143 11.834 22.143 11.836 22.143 11.838 C 22.143 11.841 22.143 11.843 22.143 11.845 C 22.143 11.848 22.143 11.85 22.143 11.852 C 22.143 11.855 22.143 11.857 22.143 11.859 C 22.143 11.862 22.143 11.864 22.143 11.866 C 22.143 11.869 22.143 11.871 22.143 11.873 C 22.143 11.876 22.143 11.878 22.143 11.88 C 22.143 11.883 22.143 11.885 22.143 11.887 C 22.143 11.89 22.143 11.892 22.143 11.894 C 22.143 11.897 22.143 11.899 22.143 11.902 C 22.143 11.904 22.143 11.906 22.143 11.909 C 22.143 11.911 22.143 11.913 22.143 11.916 C 22.143 11.918 22.143 11.92 22.143 11.923 C 22.143 11.925 22.143 11.927 22.143 11.93 C 22.143 11.932 22.143 11.935 22.143 11.937 C 22.143 11.939 22.143 11.942 22.143 11.944 C 22.143 11.946 22.143 11.949 22.143 11.951 C 22.143 11.954 22.143 11.956 22.143 11.958 C 22.143 11.961 22.143 11.963 22.143 11.966 C 22.143 11.968 22.143 11.97 22.143 11.973 C 22.143 11.975 22.143 11.978 22.143 11.98 C 22.143 11.982 22.143 11.985 22.143 11.987 C 22.143 11.99 22.143 11.992 22.143 11.994 C 22.143 11.997 22.143 11.999 22.143 12.002 C 22.143 12.004 22.143 12.006 22.143 12.009 C 22.143 12.011 22.143 12.014 22.143 12.016 C 22.143 12.019 22.143 12.021 22.143 12.023 C 22.143 12.026 22.143 12.028 22.143 12.031 C 22.143 12.033 22.143 12.036 22.143 12.038 C 22.143 12.04 22.143 12.043 22.143 12.045 C 22.143 12.048 22.143 12.05 22.143 12.053 C 22.143 12.055 22.143 12.057 22.143 12.06 C 22.143 12.062 22.143 12.065 22.143 12.067 C 22.143 12.07 22.143 12.072 22.143 12.075 C 22.143 12.077 22.143 12.079 22.143 12.082 C 22.143 12.084 22.143 12.087 22.143 12.089 C 22.143 12.092 22.143 12.094 22.143 12.097 C 22.143 12.099 22.143 12.102 22.143 12.104 C 22.143 12.107 22.143 12.109 22.143 12.112 C 22.143 12.114 22.143 12.116 22.143 12.119 C 22.143 12.121 22.143 12.124 22.143 12.126 C 22.143 12.129 22.143 12.131 22.143 12.134 C 22.143 12.136 22.143 12.139 22.143 12.141 C 22.143 12.144 22.143 12.146 22.143 12.149 C 22.143 12.151 22.143 12.154 22.143 12.156 C 22.143 12.159 22.143 12.161 22.143 12.164 C 22.143 12.166 22.143 12.169 22.143 12.171 C 22.143 12.174 22.143 12.176 22.143 12.179 C 22.143 12.181 22.143 12.184 22.143 12.186 C 22.143 12.189 22.143 12.191 22.143 12.194 C 22.143 12.196 22.143 12.199 22.143 12.201 C 22.143 12.204 22.143 12.206 22.143 12.209 C 22.143 12.211 22.143 12.214 22.143 12.216 C 22.143 12.219 22.143 12.222 22.143 12.224 C 22.143 12.227 22.143 12.229 22.143 12.232 C 22.143 12.234 22.143 12.237 22.143 12.239 C 22.143 12.242 22.143 12.244 22.143 12.247 C 22.143 12.249 22.143 12.252 22.143 12.254 C 22.143 12.257 22.143 12.26 22.143 12.262 C 22.143 12.265 22.143 12.267 22.143 12.27 C 22.143 12.272 22.143 12.275 22.143 12.277 C 22.143 12.28 22.143 12.283 22.143 12.285 C 22.143 12.288 22.143 12.29 22.143 12.293 C 22.143 12.295 22.143 12.298 22.143 12.3 C 22.143 12.303 22.143 12.306 22.143 12.308 C 22.143 12.311 22.143 12.313 22.143 12.316 C 22.143 12.318 22.143 12.321 22.143 12.324 C 22.143 12.326 22.143 12.329 22.143 12.331 C 22.143 12.334 22.143 12.337 22.143 12.339 C 22.143 12.342 22.143 12.344 22.143 12.347 C 22.143 12.349 22.143 12.352 22.143 12.355 C 22.143 12.357 22.143 12.36 22.143 12.362 C 22.143 12.365 22.143 12.368 22.143 12.37 C 22.143 12.373 22.143 12.375 22.143 12.378 C 22.143 12.381 22.143 12.383 22.143 12.386 C 22.143 12.388 22.143 12.391 22.143 12.394 C 22.143 12.396 22.143 12.399 22.143 12.402 C 22.143 12.404 22.143 12.407 22.143 12.409 C 22.143 12.412 22.143 12.415 22.143 12.417 C 22.143 12.42 22.143 12.422 22.143 12.425 C 22.143 12.428 22.143 12.43 22.143 12.433 C 22.143 12.436 22.143 12.438 22.143 12.441 C 22.143 12.443 22.143 12.446 22.143 12.449 C 22.143 12.451 22.143 12.454 22.143 12.457 C 22.143 12.459 22.143 12.462 22.143 12.465 C 22.143 12.467 22.143 12.47 22.143 12.473 C 22.143 12.475 22.143 12.478 22.143 12.48 C 22.143 12.483 22.143 12.486 22.143 12.488 C 22.143 12.491 22.143 12.494 22.143 12.496 C 22.143 12.499 22.143 12.502 22.143 12.504 C 22.143 12.507 22.143 12.51 22.143 12.512 C 22.143 12.515 22.143 12.518 22.143 12.52 C 22.143 12.523 22.143 12.526 22.143 12.528 C 22.143 12.531 22.143 12.534 22.143 12.536 C 22.143 12.539 22.143 12.542 22.143 12.544 C 22.143 12.547 22.143 12.55 22.143 12.552 C 22.143 12.555 22.143 12.558 22.143 12.56 C 22.143 12.563 22.143 12.566 22.143 12.568 C 22.143 12.571 22.143 12.574 22.143 12.577 C 22.143 12.579 22.143 12.582 22.143 12.585 C 22.143 12.587 22.143 12.59 22.143 12.593 C 22.143 12.595 22.143 12.598 22.143 12.601 C 22.143 12.603 22.143 12.606 22.143 12.609 C 22.143 12.612 22.143 12.614 22.143 12.617 C 22.143 12.62 22.143 12.622 22.143 12.625 C 22.143 12.628 22.143 12.63 22.143 12.633 C 22.143 12.636 22.143 12.639 22.143 12.641 C 22.143 12.644 22.143 12.647 22.143 12.649 C 22.143 12.652 22.143 12.655 22.143 12.658 C 22.143 12.66 22.143 12.663 22.143 12.666 C 22.143 12.669 22.143 12.671 22.143 12.674 C 22.143 12.677 22.143 12.679 22.143 12.682 C 22.143 12.685 22.143 12.688 22.143 12.69 C 22.143 12.693 22.143 12.696 22.143 12.699 C 22.143 12.701 22.143 12.704 22.143 12.707 C 22.143 12.71 22.143 12.712 22.143 12.715 C 22.143 12.718 22.143 12.72 22.143 12.723 C 22.143 12.726 22.143 12.729 22.143 12.731 C 22.143 12.734 22.143 12.737 22.143 12.74 C 22.143 12.742 22.143 12.745 22.143 12.748 C 22.143 12.751 22.143 12.753 22.143 12.756 C 22.143 12.759 22.143 12.762 22.143 12.765 C 22.143 12.767 22.143 12.77 22.143 12.773 C 22.143 12.776 22.143 12.778 22.143 12.781 C 22.143 12.784 22.143 12.787 22.143 12.789 C 22.143 12.792 22.143 12.795 22.143 12.798 C 22.143 12.801 22.143 12.803 22.143 12.806 C 22.143 12.809 22.143 12.812 22.143 12.814 C 22.143 12.817 22.143 12.82 22.143 12.823 C 22.143 12.826 22.143 12.828 22.143 12.831 C 22.143 12.834 22.143 12.837 22.143 12.839 C 22.143 12.842 22.143 12.845 22.143 12.848 C 22.143 12.851 22.143 12.853 22.143 12.856 C 22.143 12.859 22.143 12.862 22.143 12.865 C 22.143 12.867 22.143 12.87 22.143 12.873 C 22.143 12.876 22.143 12.879 22.143 12.881 C 22.143 12.884 22.143 12.887 22.143 12.89 C 22.143 12.893 22.143 12.895 22.143 12.898 C 22.143 12.901 22.143 12.904 22.143 12.907 C 22.143 12.909 22.143 12.912 22.143 12.915 C 22.143 12.918 22.143 12.921 22.143 12.924 C 22.143 12.926 22.143 12.929 22.143 12.932 C 22.143 12.935 22.143 12.938 22.143 12.94 C 22.143 12.943 22.143 12.946 22.143 12.949 C 22.143 12.952 22.143 12.955 22.143 12.957 C 22.143 12.96 22.143 12.963 22.143 12.966 C 22.143 12.969 22.143 12.972 22.143 12.974 C 22.143 12.977 22.143 12.98 22.143 12.983 C 22.143 12.986 22.143 12.989 22.143 12.991 C 22.143 12.994 22.143 12.997 22.143 13 C 22.143 13.003 22.143 13.006 22.143 13.008 C 22.143 13.011 22.143 13.014 22.143 13.017 C 22.143 13.02 22.143 13.023 22.143 13.025 C 22.143 13.028 22.143 13.031 22.143 13.034 C 22.143 13.037 22.143 13.04 22.143 13.043 C 22.143 13.045 22.143 13.048 22.143 13.051 C 22.143 13.054 22.143 13.057 22.143 13.06 C 22.143 13.063 22.143 13.065 22.143 13.068 C 22.143 13.071 22.143 13.074 22.143 13.077 C 22.143 13.08 22.143 13.083 22.143 13.086 C 22.143 13.088 22.143 13.091 22.143 13.094 C 22.143 13.097 22.143 13.1 22.143 13.103 C 22.143 13.106 22.143 13.109 22.143 13.111 C 22.143 13.114 22.143 13.117 22.143 13.12 C 22.143 13.123 22.143 13.126 22.143 13.129 C 22.143 13.132 22.143 13.134 22.143 13.137 C 22.143 13.14 22.143 13.143 22.143 13.146 C 22.143 13.149 22.143 13.152 22.143 13.155 C 22.143 13.158 22.143 13.16 22.143 13.163 C 22.143 13.166 22.143 13.169 22.143 13.172 C 22.143 13.175 22.143 13.178 22.143 13.181 C 22.143 13.184 22.143 13.186 22.143 13.189 C 22.143 13.192 22.143 13.195 22.143 13.198 C 22.143 13.201 22.143 13.204 22.143 13.207 C 22.143 13.21 22.143 13.213 22.143 13.215 C 22.143 13.218 22.143 13.221 22.143 13.224 C 22.143 13.227 22.143 13.23 22.143 13.233 C 22.143 13.236 22.143 13.239 22.143 13.242 C 22.143 13.245 22.143 13.248 22.143 13.25 C 22.143 13.253 22.143 13.256 22.143 13.259 C 22.143 13.262 22.143 13.265 22.143 13.268 C 22.143 13.271 22.143 13.274 22.143 13.277 C 22.143 13.28 22.143 13.283 22.143 13.285 C 22.143 13.288 22.143 13.291 22.143 13.294 C 22.143 13.297 22.143 13.3 22.143 13.303 C 22.143 13.306 22.143 13.309 22.143 13.312 C 22.143 13.315 22.143 13.318 22.143 13.321 C 22.143 13.324 22.143 13.327 22.143 13.329 C 22.143 13.332 22.143 13.335 22.143 13.338 C 22.143 13.341 22.143 13.344 22.143 13.347 C 22.143 13.35 22.143 13.353 22.143 13.356 C 22.143 13.359 22.143 13.362 22.143 13.365 C 22.143 13.368 22.143 13.371 22.143 13.374 C 22.143 13.377 22.143 13.38 22.143 13.382 C 22.143 13.385 22.143 13.388 22.143 13.391 C 22.143 13.394 22.143 13.397 22.143 13.4 C 22.143 13.403 22.143 13.406 22.143 13.409 C 22.143 13.412 22.143 13.415 22.143 13.418 C 22.143 13.421 22.143 13.424 22.143 13.427 C 22.143 13.43 22.143 13.433 22.143 13.436 C 22.143 13.439 22.143 13.442 22.143 13.445 C 22.143 13.448 22.143 13.451 22.143 13.454 C 22.143 13.456 22.143 13.459 22.143 13.462 C 22.143 13.465 22.143 13.468 22.143 13.471 C 22.143 13.474 22.143 13.477 22.143 13.48 C 22.143 13.483 22.143 13.486 22.143 13.489 C 22.143 13.492 22.143 13.495 22.143 13.498 C 22.143 13.501 22.143 13.504 22.143 13.507 C 22.143 13.51 22.143 13.513 22.143 13.516 C 22.143 13.519 22.143 13.522 22.143 13.525 C 22.143 13.528 22.143 13.531 22.143 13.534 C 22.143 13.537 22.143 13.54 22.143 13.543 C 22.143 13.546 22.143 13.549 22.143 13.552 C 22.143 13.555 22.143 13.558 22.143 13.561 C 22.143 13.564 22.143 13.567 22.143 13.57 C 22.143 13.573 22.143 13.576 22.143 13.579 C 22.143 13.582 22.143 13.585 22.143 13.588 C 22.143 13.591 22.143 13.594 22.143 13.597 C 22.143 13.6 22.143 13.603 22.143 13.606 C 22.143 13.609 22.143 13.612 22.143 13.615 C 22.143 13.618 22.143 13.621 22.143 13.624 C 22.143 13.627 22.143 13.63 22.143 13.633 C 22.143 13.636 22.143 13.639 22.143 13.642 C 22.143 13.645 22.143 13.648 22.143 13.651 C 22.143 13.654 22.143 13.657 22.143 13.66 C 22.143 13.663 22.143 13.666 22.143 13.669 C 22.143 13.672 22.143 13.675 22.143 13.678 C 22.143 13.681 22.143 13.684 22.143 13.687 C 22.143 13.69 22.143 13.693 22.143 13.696 C 22.143 13.699 22.143 13.702 22.143 13.705 C 22.143 13.708 22.143 13.711 22.143 13.714 C 22.143 13.717 22.143 13.72 22.143 13.724 C 22.143 13.727 22.143 13.73 22.143 13.733 C 22.143 13.736 22.143 13.739 22.143 13.742 C 22.143 13.745 22.143 13.748 22.143 13.751 C 22.143 13.754 22.143 13.757 22.143 13.76 C 22.143 13.763 22.143 13.766 22.143 13.769 C 22.143 13.772 22.143 13.775 22.143 13.778 C 22.143 13.781 22.143 13.784 22.143 13.787 C 22.143 13.79 22.143 13.793 22.143 13.796 C 22.143 13.799 22.143 13.802 22.143 13.806 C 22.143 13.809 22.143 13.812 22.143 13.815 C 22.143 13.818 22.143 13.821 22.143 13.824 C 22.143 13.827 22.143 13.83 22.143 13.833 C 22.143 13.836 22.143 13.839 22.143 13.842 C 22.143 13.845 22.143 13.848 22.143 13.851 C 22.143 13.854 22.143 13.857 22.143 13.86 C 22.143 13.864 22.143 13.867 22.143 13.87 C 22.143 13.873 22.143 13.876 22.143 13.879 C 22.143 13.882 22.143 13.885 22.143 13.888 C 22.143 13.891 22.143 13.894 22.143 13.897 C 22.143 13.9 22.143 13.903 22.143 13.906 C 22.143 13.909 22.143 13.913 22.143 13.916 C 22.143 13.919 22.143 13.922 22.143 13.925 C 22.143 13.928 22.143 13.931 22.143 13.934 C 22.143 13.937 22.143 13.94 22.143 13.943 C 22.143 13.946 22.143 13.949 22.143 13.952 C 22.143 13.955 22.143 13.959 22.143 13.962 C 22.143 13.965 22.143 13.968 22.143 13.971 C 22.143 13.974 22.143 13.977 22.143 13.98 C 22.143 13.983 22.143 13.986 22.143 13.989 C 22.143 13.992 22.143 13.995 22.143 13.999 C 22.143 14.002 22.143 14.005 22.143 14.008 C 22.143 14.011 22.143 14.014 22.143 14.017 C 22.143 14.02 22.143 14.023 22.143 14.026 C 22.143 14.029 22.143 14.032 22.143 14.036 C 22.143 14.039 22.143 14.042 22.143 14.045 C 22.143 14.048 22.143 14.051 22.143 14.054 C 22.143 14.057 22.143 14.06 22.143 14.063 C 22.143 14.066 22.143 14.07 22.143 14.073 C 22.143 14.076 22.143 14.079 22.143 14.082 C 22.143 14.085 22.143 14.088 22.143 14.091 C 22.143 14.094 22.143 14.097 22.143 14.1 C 22.143 14.104 22.143 14.107 22.143 14.11 C 22.143 14.113 22.143 14.116 22.143 14.119 C 22.143 14.122 22.143 14.125 22.143 14.128 C 22.143 14.131 22.143 14.135 22.143 14.138 C 22.143 14.141 22.143 14.144 22.143 14.147 C 22.143 14.15 22.143 14.153 22.143 14.156 C 22.143 14.159 22.143 14.162 22.143 14.166 C 22.143 14.169 22.143 14.172 22.143 14.175 C 22.143 14.178 22.143 14.181 22.143 14.184 C 22.143 14.187 22.143 14.19 22.143 14.194 C 22.143 14.197 22.143 14.2 22.143 14.203 C 22.143 14.206 22.143 14.209 22.143 14.212 C 22.143 14.215 22.143 14.218 22.143 14.222 C 22.143 14.225 22.143 14.228 22.143 14.231 C 22.143 14.234 22.143 14.237 22.143 14.24 C 22.143 14.243 22.143 14.247 22.143 14.25 C 22.143 14.253 22.143 14.256 22.143 14.259 C 22.143 14.262 22.143 14.265 22.143 14.268 C 22.143 14.271 22.143 14.275 22.143 14.278 C 22.143 14.281 22.143 14.284 22.143 14.287 C 22.143 14.29 22.143 14.293 22.143 14.296 C 22.143 14.3 22.143 14.303 22.143 14.306 C 22.143 14.309 22.143 14.312 22.143 14.315 C 22.143 14.318 22.143 14.321 22.143 14.325 C 22.143 14.328 22.143 14.331 22.143 14.334 C 22.143 14.337 22.143 14.34 22.143 14.343 C 22.143 14.346 22.143 14.35 22.143 14.353 C 22.143 14.356 22.143 14.359 22.143 14.362 C 22.143 14.365 22.143 14.368 22.143 14.372 C 22.143 14.375 22.143 14.378 22.143 14.381 C 22.143 14.384 22.143 14.387 22.143 14.39 C 22.143 14.393 22.143 14.397 22.143 14.4 C 22.143 14.403 22.143 14.406 22.143 14.409 C 22.143 14.412 22.143 14.415 22.143 14.419 C 22.143 14.422 22.143 14.425 22.143 14.428 C 22.143 14.431 22.143 14.434 22.143 14.437 C 22.143 14.441 22.143 14.444 22.143 14.447 C 22.143 14.45 22.143 14.453 22.143 14.456 C 22.143 14.459 22.143 14.463 22.143 14.466 C 22.143 14.469 22.143 14.472 22.143 14.475 C 22.143 14.478 22.143 14.481 22.143 14.485 C 22.143 14.488 22.143 14.491 22.143 14.494 C 22.143 14.497 22.143 14.5 22.143 14.503 C 22.143 14.507 22.143 14.51 22.143 14.513 C 22.143 14.516 22.143 14.519 22.143 14.522 C 22.143 14.525 22.143 14.529 22.143 14.532 C 22.143 14.535 22.143 14.538 22.143 14.541 C 22.143 14.544 22.143 14.547 22.143 14.551 C 22.143 14.554 22.143 14.557 22.143 14.56 C 22.143 14.563 22.143 14.566 22.143 14.57 C 22.143 14.573 22.143 14.576 22.143 14.579 C 22.143 14.582 22.143 14.585 22.143 14.588 C 22.143 14.592 22.143 14.595 22.143 14.598 C 22.143 14.601 22.143 14.604 22.143 14.607 C 22.143 14.611 22.143 14.614 22.143 14.617 C 22.143 14.62 22.143 14.623 22.143 14.626 C 22.143 14.63 22.143 14.633 22.143 14.636 C 22.143 14.639 22.143 14.642 22.143 14.645 C 22.143 14.648 22.143 14.652 22.143 14.655 C 22.143 14.658 22.143 14.661 22.143 14.664 C 22.143 14.667 22.143 14.671 22.143 14.674 C 22.143 14.677 22.143 14.68 22.143 14.683 C 22.143 14.686 22.143 14.69 22.143 14.693 C 22.143 14.696 22.143 14.699 22.143 14.702 C 22.143 14.705 22.143 14.709 22.143 14.712 C 22.143 14.715 22.143 14.718 22.143 14.721 C 22.143 14.724 22.143 14.728 22.143 14.731 C 22.143 14.734 22.143 14.737 22.143 14.74 C 22.143 14.743 22.143 14.747 22.143 14.75 C 22.143 14.753 22.143 14.756 22.143 14.759 C 22.143 14.762 22.143 14.766 22.143 14.769 C 22.143 14.772 22.143 14.775 22.143 14.778 C 22.143 14.781 22.143 14.785 22.143 14.788 C 22.143 14.791 22.143 14.794 22.143 14.797 C 22.143 14.8 22.143 14.804 22.143 14.807 C 22.143 14.81 22.143 14.813 22.143 14.816 C 22.143 14.82 22.143 14.823 22.143 14.826 C 22.143 14.829 22.143 14.832 22.143 14.835 C 22.143 14.839 22.143 14.842 22.143 14.845 C 22.143 14.848 22.143 14.851 22.143 14.854 C 22.143 14.858 22.143 14.861 22.143 14.864 C 22.143 14.867 22.143 14.87 22.143 14.873 C 22.143 14.877 22.143 14.88 22.143 14.883 C 22.143 14.886 22.143 14.889 22.143 14.893 C 22.143 14.896 22.143 14.899 22.143 14.902 C 22.143 14.905 22.143 14.908 22.143 14.912 C 22.143 14.915 22.143 14.918 22.143 14.921 C 22.143 14.924 22.143 14.928 22.143 14.931 C 22.143 14.934 22.143 14.937 22.143 14.94 C 22.143 14.943 22.143 14.947 22.143 14.95 C 22.143 14.953 22.143 14.956 22.143 14.959 C 22.143 14.962 22.143 14.966 22.143 14.969 C 22.143 14.972 22.143 14.975 22.143 14.978 C 22.143 14.982 22.143 14.985 22.143 14.988 C 22.143 14.991 22.143 14.994 22.143 14.997 C 22.143 15.001 22.143 15.004 22.143 15.007 C 22.143 15.01 22.143 15.013 22.143 15.017 C 22.143 15.02 22.143 15.023 22.143 15.026 C 22.143 15.029 22.143 15.032 22.143 15.036 C 22.143 15.039 22.143 15.042 22.143 15.045 C 22.143 15.048 22.143 15.052 22.143 15.055 C 22.143 15.058 22.143 15.061 22.143 15.064 C 22.143 15.068 22.143 15.071 22.143 15.074 C 22.143 15.077 22.143 15.08 22.143 15.083 C 22.143 15.087 22.143 15.09 22.143 15.093 C 22.143 15.096 22.143 15.099 22.143 15.103 C 22.143 15.106 22.143 15.109 22.143 15.112 C 22.143 15.115 22.143 15.118 22.143 15.122 C 22.143 15.125 22.143 15.128 22.143 15.131 C 22.143 15.134 22.143 15.138 22.143 15.141 C 22.143 15.144 22.143 15.147 22.143 15.15 C 22.143 15.154 22.143 15.157 22.143 15.16 C 22.143 15.163 22.143 15.166 22.143 15.169 C 22.143 15.173 22.143 15.176 22.143 15.179 C 22.143 15.182 22.143 15.185 22.143 15.189 C 22.143 15.192 22.143 15.195 22.143 15.198 C 22.143 15.201 22.143 15.205 22.143 15.208 C 22.143 15.211 22.143 15.214 22.143 15.217 C 22.143 15.22 22.143 15.224 22.143 15.227 C 22.143 15.23 22.143 15.233 22.143 15.236 C 22.143 15.24 22.143 15.243 22.143 15.246 C 22.143 15.249 22.143 15.252 22.143 15.256 C 22.143 15.259 22.143 15.262 22.143 15.265 C 22.143 15.268 22.143 15.272 22.143 15.275 C 22.143 15.278 22.143 15.281 22.143 15.284 C 22.143 15.287 22.143 15.291 22.143 15.294 C 22.143 15.297 22.143 15.3 22.143 15.303 C 22.143 15.307 22.143 15.31 22.143 15.313 C 22.143 15.316 22.143 15.319 22.143 15.323 C 22.143 15.326 22.143 15.329 22.143 15.332 C 22.143 15.335 22.143 15.338 22.143 15.342 C 22.143 15.345 22.143 15.348 22.143 15.351 C 22.143 15.354 22.143 15.358 22.143 15.361 C 22.143 15.364 22.143 15.367 22.143 15.37 C 22.143 15.374 22.143 15.377 22.143 15.38 C 22.143 15.383 22.143 15.386 22.143 15.39 C 22.143 15.393 22.143 15.396 22.143 15.399 C 22.143 15.402 22.143 15.405 22.143 15.409 C 22.143 15.412 22.143 15.415 22.143 15.418 C 22.143 15.421 22.143 15.425 22.143 15.428 C 22.143 15.431 22.143 15.434 22.143 15.437 C 22.143 15.441 22.143 15.444 22.143 15.447 C 22.143 15.45 22.143 15.453 22.143 15.456 C 22.143 15.46 22.143 15.463 22.143 15.466 C 22.143 15.469 22.143 15.472 22.143 15.476 C 22.143 15.479 22.143 15.482 22.143 15.485 C 22.143 15.488 22.143 15.492 22.143 15.495 C 22.143 15.498 22.143 15.501 22.143 15.504 C 22.143 15.507 22.143 15.511 22.143 15.514 C 22.143 15.517 22.143 15.52 22.143 15.523 C 22.143 15.527 22.143 15.53 22.143 15.533 C 22.143 15.536 22.143 15.539 22.143 15.543 C 22.143 15.546 22.143 15.549 22.143 15.552 C 22.143 15.555 22.143 15.558 22.143 15.562 C 22.143 15.565 22.143 15.568 22.143 15.571 C 22.143 15.574 22.143 15.578 22.143 15.581 C 22.143 15.584 22.143 15.587 22.143 15.59 C 22.143 15.594 22.143 15.597 22.143 15.6 C 22.143 15.603 22.143 15.606 22.143 15.609 C 22.143 15.613 22.143 15.616 22.143 15.619 C 22.143 15.622 22.143 15.625 22.143 15.629 C 22.143 15.632 22.143 15.635 22.143 15.638 C 22.143 15.641 22.143 15.644 22.143 15.648 C 22.143 15.651 22.143 15.654 22.143 15.657 C 22.143 15.66 22.143 15.664 22.143 15.667 C 22.143 15.67 22.143 15.673 22.143 15.676 C 22.143 15.68 22.143 15.683 22.143 15.686 C 22.143 15.689 22.143 15.692 22.143 15.695 C 22.143 15.699 22.143 15.702 22.143 15.705 C 22.143 15.708 22.143 15.711 22.143 15.715 C 22.143 15.718 22.143 15.721 22.143 15.724 C 22.143 15.727 22.143 15.73 22.143 15.734 C 22.143 15.737 22.143 15.74 22.143 15.743 C 22.143 15.746 22.143 15.749 22.143 15.753 C 22.143 15.756 22.143 15.759 22.143 15.762 C 22.143 15.765 22.143 15.769 22.143 15.772 C 22.143 15.775 22.143 15.778 22.143 15.781 C 22.143 15.784 22.143 15.788 22.143 15.791 C 22.143 15.794 22.143 15.797 22.143 15.8 C 22.143 15.804 22.143 15.807 22.143 15.81 C 22.143 15.813 22.143 15.816 22.143 15.819 C 22.143 15.823 22.143 15.826 22.143 15.829 C 22.143 15.832 22.143 15.835 22.143 15.838 C 22.143 15.842 22.143 15.845 22.143 15.848 C 22.143 15.851 22.143 15.854 22.143 15.858 C 22.143 15.861 22.143 15.864 22.143 15.867 C 22.143 15.87 22.143 15.873 22.143 15.877 C 22.143 15.88 22.143 15.883 22.143 15.886 C 22.143 15.889 22.143 15.892 22.143 15.896 C 22.143 15.899 22.143 15.902 22.143 15.905 C 22.143 15.908 22.143 15.911 22.143 15.915 C 22.143 15.918 22.143 15.921 22.143 15.924 C 22.143 15.927 22.143 15.93 22.143 15.934 C 22.143 15.937 22.143 15.94 22.143 15.943 C 22.143 15.946 22.143 15.949 22.143 15.953 C 22.143 15.956 22.143 15.959 22.143 15.962 C 22.143 15.965 22.143 15.968 22.143 15.972 C 22.143 15.975 22.143 15.978 22.143 15.981 C 22.143 15.984 22.143 15.987 22.143 15.991 C 22.143 15.994 22.143 15.997 22.143 16 L 23.143 16 L 24.143 16 C 24.143 15.997 24.143 15.994 24.143 15.991 C 24.143 15.987 24.143 15.984 24.143 15.981 C 24.143 15.978 24.143 15.975 24.143 15.972 C 24.143 15.968 24.143 15.965 24.143 15.962 C 24.143 15.959 24.143 15.956 24.143 15.953 C 24.143 15.949 24.143 15.946 24.143 15.943 C 24.143 15.94 24.143 15.937 24.143 15.934 C 24.143 15.93 24.143 15.927 24.143 15.924 C 24.143 15.921 24.143 15.918 24.143 15.915 C 24.143 15.911 24.143 15.908 24.143 15.905 C 24.143 15.902 24.143 15.899 24.143 15.896 C 24.143 15.892 24.143 15.889 24.143 15.886 C 24.143 15.883 24.143 15.88 24.143 15.877 C 24.143 15.873 24.143 15.87 24.143 15.867 C 24.143 15.864 24.143 15.861 24.143 15.858 C 24.143 15.854 24.143 15.851 24.143 15.848 C 24.143 15.845 24.143 15.842 24.143 15.838 C 24.143 15.835 24.143 15.832 24.143 15.829 C 24.143 15.826 24.143 15.823 24.143 15.819 C 24.143 15.816 24.143 15.813 24.143 15.81 C 24.143 15.807 24.143 15.804 24.143 15.8 C 24.143 15.797 24.143 15.794 24.143 15.791 C 24.143 15.788 24.143 15.784 24.143 15.781 C 24.143 15.778 24.143 15.775 24.143 15.772 C 24.143 15.769 24.143 15.765 24.143 15.762 C 24.143 15.759 24.143 15.756 24.143 15.753 C 24.143 15.749 24.143 15.746 24.143 15.743 C 24.143 15.74 24.143 15.737 24.143 15.734 C 24.143 15.73 24.143 15.727 24.143 15.724 C 24.143 15.721 24.143 15.718 24.143 15.715 C 24.143 15.711 24.143 15.708 24.143 15.705 C 24.143 15.702 24.143 15.699 24.143 15.695 C 24.143 15.692 24.143 15.689 24.143 15.686 C 24.143 15.683 24.143 15.68 24.143 15.676 C 24.143 15.673 24.143 15.67 24.143 15.667 C 24.143 15.664 24.143 15.66 24.143 15.657 C 24.143 15.654 24.143 15.651 24.143 15.648 C 24.143 15.644 24.143 15.641 24.143 15.638 C 24.143 15.635 24.143 15.632 24.143 15.629 C 24.143 15.625 24.143 15.622 24.143 15.619 C 24.143 15.616 24.143 15.613 24.143 15.609 C 24.143 15.606 24.143 15.603 24.143 15.6 C 24.143 15.597 24.143 15.594 24.143 15.59 C 24.143 15.587 24.143 15.584 24.143 15.581 C 24.143 15.578 24.143 15.574 24.143 15.571 C 24.143 15.568 24.143 15.565 24.143 15.562 C 24.143 15.558 24.143 15.555 24.143 15.552 C 24.143 15.549 24.143 15.546 24.143 15.543 C 24.143 15.539 24.143 15.536 24.143 15.533 C 24.143 15.53 24.143 15.527 24.143 15.523 C 24.143 15.52 24.143 15.517 24.143 15.514 C 24.143 15.511 24.143 15.507 24.143 15.504 C 24.143 15.501 24.143 15.498 24.143 15.495 C 24.143 15.492 24.143 15.488 24.143 15.485 C 24.143 15.482 24.143 15.479 24.143 15.476 C 24.143 15.472 24.143 15.469 24.143 15.466 C 24.143 15.463 24.143 15.46 24.143 15.456 C 24.143 15.453 24.143 15.45 24.143 15.447 C 24.143 15.444 24.143 15.441 24.143 15.437 C 24.143 15.434 24.143 15.431 24.143 15.428 C 24.143 15.425 24.143 15.421 24.143 15.418 C 24.143 15.415 24.143 15.412 24.143 15.409 C 24.143 15.405 24.143 15.402 24.143 15.399 C 24.143 15.396 24.143 15.393 24.143 15.39 C 24.143 15.386 24.143 15.383 24.143 15.38 C 24.143 15.377 24.143 15.374 24.143 15.37 C 24.143 15.367 24.143 15.364 24.143 15.361 C 24.143 15.358 24.143 15.354 24.143 15.351 C 24.143 15.348 24.143 15.345 24.143 15.342 C 24.143 15.338 24.143 15.335 24.143 15.332 C 24.143 15.329 24.143 15.326 24.143 15.323 C 24.143 15.319 24.143 15.316 24.143 15.313 C 24.143 15.31 24.143 15.307 24.143 15.303 C 24.143 15.3 24.143 15.297 24.143 15.294 C 24.143 15.291 24.143 15.287 24.143 15.284 C 24.143 15.281 24.143 15.278 24.143 15.275 C 24.143 15.272 24.143 15.268 24.143 15.265 C 24.143 15.262 24.143 15.259 24.143 15.256 C 24.143 15.252 24.143 15.249 24.143 15.246 C 24.143 15.243 24.143 15.24 24.143 15.236 C 24.143 15.233 24.143 15.23 24.143 15.227 C 24.143 15.224 24.143 15.22 24.143 15.217 C 24.143 15.214 24.143 15.211 24.143 15.208 C 24.143 15.205 24.143 15.201 24.143 15.198 C 24.143 15.195 24.143 15.192 24.143 15.189 C 24.143 15.185 24.143 15.182 24.143 15.179 C 24.143 15.176 24.143 15.173 24.143 15.169 C 24.143 15.166 24.143 15.163 24.143 15.16 C 24.143 15.157 24.143 15.154 24.143 15.15 C 24.143 15.147 24.143 15.144 24.143 15.141 C 24.143 15.138 24.143 15.134 24.143 15.131 C 24.143 15.128 24.143 15.125 24.143 15.122 C 24.143 15.118 24.143 15.115 24.143 15.112 C 24.143 15.109 24.143 15.106 24.143 15.103 C 24.143 15.099 24.143 15.096 24.143 15.093 C 24.143 15.09 24.143 15.087 24.143 15.083 C 24.143 15.08 24.143 15.077 24.143 15.074 C 24.143 15.071 24.143 15.068 24.143 15.064 C 24.143 15.061 24.143 15.058 24.143 15.055 C 24.143 15.052 24.143 15.048 24.143 15.045 C 24.143 15.042 24.143 15.039 24.143 15.036 C 24.143 15.032 24.143 15.029 24.143 15.026 C 24.143 15.023 24.143 15.02 24.143 15.017 C 24.143 15.013 24.143 15.01 24.143 15.007 C 24.143 15.004 24.143 15.001 24.143 14.997 C 24.143 14.994 24.143 14.991 24.143 14.988 C 24.143 14.985 24.143 14.982 24.143 14.978 C 24.143 14.975 24.143 14.972 24.143 14.969 C 24.143 14.966 24.143 14.962 24.143 14.959 C 24.143 14.956 24.143 14.953 24.143 14.95 C 24.143 14.947 24.143 14.943 24.143 14.94 C 24.143 14.937 24.143 14.934 24.143 14.931 C 24.143 14.928 24.143 14.924 24.143 14.921 C 24.143 14.918 24.143 14.915 24.143 14.912 C 24.143 14.908 24.143 14.905 24.143 14.902 C 24.143 14.899 24.143 14.896 24.143 14.893 C 24.143 14.889 24.143 14.886 24.143 14.883 C 24.143 14.88 24.143 14.877 24.143 14.873 C 24.143 14.87 24.143 14.867 24.143 14.864 C 24.143 14.861 24.143 14.858 24.143 14.854 C 24.143 14.851 24.143 14.848 24.143 14.845 C 24.143 14.842 24.143 14.839 24.143 14.835 C 24.143 14.832 24.143 14.829 24.143 14.826 C 24.143 14.823 24.143 14.82 24.143 14.816 C 24.143 14.813 24.143 14.81 24.143 14.807 C 24.143 14.804 24.143 14.8 24.143 14.797 C 24.143 14.794 24.143 14.791 24.143 14.788 C 24.143 14.785 24.143 14.781 24.143 14.778 C 24.143 14.775 24.143 14.772 24.143 14.769 C 24.143 14.766 24.143 14.762 24.143 14.759 C 24.143 14.756 24.143 14.753 24.143 14.75 C 24.143 14.747 24.143 14.743 24.143 14.74 C 24.143 14.737 24.143 14.734 24.143 14.731 C 24.143 14.728 24.143 14.724 24.143 14.721 C 24.143 14.718 24.143 14.715 24.143 14.712 C 24.143 14.709 24.143 14.705 24.143 14.702 C 24.143 14.699 24.143 14.696 24.143 14.693 C 24.143 14.69 24.143 14.686 24.143 14.683 C 24.143 14.68 24.143 14.677 24.143 14.674 C 24.143 14.671 24.143 14.667 24.143 14.664 C 24.143 14.661 24.143 14.658 24.143 14.655 C 24.143 14.652 24.143 14.648 24.143 14.645 C 24.143 14.642 24.143 14.639 24.143 14.636 C 24.143 14.633 24.143 14.63 24.143 14.626 C 24.143 14.623 24.143 14.62 24.143 14.617 C 24.143 14.614 24.143 14.611 24.143 14.607 C 24.143 14.604 24.143 14.601 24.143 14.598 C 24.143 14.595 24.143 14.592 24.143 14.588 C 24.143 14.585 24.143 14.582 24.143 14.579 C 24.143 14.576 24.143 14.573 24.143 14.57 C 24.143 14.566 24.143 14.563 24.143 14.56 C 24.143 14.557 24.143 14.554 24.143 14.551 C 24.143 14.547 24.143 14.544 24.143 14.541 C 24.143 14.538 24.143 14.535 24.143 14.532 C 24.143 14.529 24.143 14.525 24.143 14.522 C 24.143 14.519 24.143 14.516 24.143 14.513 C 24.143 14.51 24.143 14.507 24.143 14.503 C 24.143 14.5 24.143 14.497 24.143 14.494 C 24.143 14.491 24.143 14.488 24.143 14.485 C 24.143 14.481 24.143 14.478 24.143 14.475 C 24.143 14.472 24.143 14.469 24.143 14.466 C 24.143 14.463 24.143 14.459 24.143 14.456 C 24.143 14.453 24.143 14.45 24.143 14.447 C 24.143 14.444 24.143 14.441 24.143 14.437 C 24.143 14.434 24.143 14.431 24.143 14.428 C 24.143 14.425 24.143 14.422 24.143 14.419 C 24.143 14.415 24.143 14.412 24.143 14.409 C 24.143 14.406 24.143 14.403 24.143 14.4 C 24.143 14.397 24.143 14.393 24.143 14.39 C 24.143 14.387 24.143 14.384 24.143 14.381 C 24.143 14.378 24.143 14.375 24.143 14.372 C 24.143 14.368 24.143 14.365 24.143 14.362 C 24.143 14.359 24.143 14.356 24.143 14.353 C 24.143 14.35 24.143 14.346 24.143 14.343 C 24.143 14.34 24.143 14.337 24.143 14.334 C 24.143 14.331 24.143 14.328 24.143 14.325 C 24.143 14.321 24.143 14.318 24.143 14.315 C 24.143 14.312 24.143 14.309 24.143 14.306 C 24.143 14.303 24.143 14.3 24.143 14.296 C 24.143 14.293 24.143 14.29 24.143 14.287 C 24.143 14.284 24.143 14.281 24.143 14.278 C 24.143 14.275 24.143 14.271 24.143 14.268 C 24.143 14.265 24.143 14.262 24.143 14.259 C 24.143 14.256 24.143 14.253 24.143 14.25 C 24.143 14.247 24.143 14.243 24.143 14.24 C 24.143 14.237 24.143 14.234 24.143 14.231 C 24.143 14.228 24.143 14.225 24.143 14.222 C 24.143 14.218 24.143 14.215 24.143 14.212 C 24.143 14.209 24.143 14.206 24.143 14.203 C 24.143 14.2 24.143 14.197 24.143 14.194 C 24.143 14.19 24.143 14.187 24.143 14.184 C 24.143 14.181 24.143 14.178 24.143 14.175 C 24.143 14.172 24.143 14.169 24.143 14.166 C 24.143 14.162 24.143 14.159 24.143 14.156 C 24.143 14.153 24.143 14.15 24.143 14.147 C 24.143 14.144 24.143 14.141 24.143 14.138 C 24.143 14.135 24.143 14.131 24.143 14.128 C 24.143 14.125 24.143 14.122 24.143 14.119 C 24.143 14.116 24.143 14.113 24.143 14.11 C 24.143 14.107 24.143 14.104 24.143 14.1 C 24.143 14.097 24.143 14.094 24.143 14.091 C 24.143 14.088 24.143 14.085 24.143 14.082 C 24.143 14.079 24.143 14.076 24.143 14.073 C 24.143 14.07 24.143 14.066 24.143 14.063 C 24.143 14.06 24.143 14.057 24.143 14.054 C 24.143 14.051 24.143 14.048 24.143 14.045 C 24.143 14.042 24.143 14.039 24.143 14.036 C 24.143 14.032 24.143 14.029 24.143 14.026 C 24.143 14.023 24.143 14.02 24.143 14.017 C 24.143 14.014 24.143 14.011 24.143 14.008 C 24.143 14.005 24.143 14.002 24.143 13.999 C 24.143 13.995 24.143 13.992 24.143 13.989 C 24.143 13.986 24.143 13.983 24.143 13.98 C 24.143 13.977 24.143 13.974 24.143 13.971 C 24.143 13.968 24.143 13.965 24.143 13.962 C 24.143 13.959 24.143 13.955 24.143 13.952 C 24.143 13.949 24.143 13.946 24.143 13.943 C 24.143 13.94 24.143 13.937 24.143 13.934 C 24.143 13.931 24.143 13.928 24.143 13.925 C 24.143 13.922 24.143 13.919 24.143 13.916 C 24.143 13.913 24.143 13.909 24.143 13.906 C 24.143 13.903 24.143 13.9 24.143 13.897 C 24.143 13.894 24.143 13.891 24.143 13.888 C 24.143 13.885 24.143 13.882 24.143 13.879 C 24.143 13.876 24.143 13.873 24.143 13.87 C 24.143 13.867 24.143 13.864 24.143 13.86 C 24.143 13.857 24.143 13.854 24.143 13.851 C 24.143 13.848 24.143 13.845 24.143 13.842 C 24.143 13.839 24.143 13.836 24.143 13.833 C 24.143 13.83 24.143 13.827 24.143 13.824 C 24.143 13.821 24.143 13.818 24.143 13.815 C 24.143 13.812 24.143 13.809 24.143 13.806 C 24.143 13.802 24.143 13.799 24.143 13.796 C 24.143 13.793 24.143 13.79 24.143 13.787 C 24.143 13.784 24.143 13.781 24.143 13.778 C 24.143 13.775 24.143 13.772 24.143 13.769 C 24.143 13.766 24.143 13.763 24.143 13.76 C 24.143 13.757 24.143 13.754 24.143 13.751 C 24.143 13.748 24.143 13.745 24.143 13.742 C 24.143 13.739 24.143 13.736 24.143 13.733 C 24.143 13.73 24.143 13.727 24.143 13.724 C 24.143 13.72 24.143 13.717 24.143 13.714 C 24.143 13.711 24.143 13.708 24.143 13.705 C 24.143 13.702 24.143 13.699 24.143 13.696 C 24.143 13.693 24.143 13.69 24.143 13.687 C 24.143 13.684 24.143 13.681 24.143 13.678 C 24.143 13.675 24.143 13.672 24.143 13.669 C 24.143 13.666 24.143 13.663 24.143 13.66 C 24.143 13.657 24.143 13.654 24.143 13.651 C 24.143 13.648 24.143 13.645 24.143 13.642 C 24.143 13.639 24.143 13.636 24.143 13.633 C 24.143 13.63 24.143 13.627 24.143 13.624 C 24.143 13.621 24.143 13.618 24.143 13.615 C 24.143 13.612 24.143 13.609 24.143 13.606 C 24.143 13.603 24.143 13.6 24.143 13.597 C 24.143 13.594 24.143 13.591 24.143 13.588 C 24.143 13.585 24.143 13.582 24.143 13.579 C 24.143 13.576 24.143 13.573 24.143 13.57 C 24.143 13.567 24.143 13.564 24.143 13.561 C 24.143 13.558 24.143 13.555 24.143 13.552 C 24.143 13.549 24.143 13.546 24.143 13.543 C 24.143 13.54 24.143 13.537 24.143 13.534 C 24.143 13.531 24.143 13.528 24.143 13.525 C 24.143 13.522 24.143 13.519 24.143 13.516 C 24.143 13.513 24.143 13.51 24.143 13.507 C 24.143 13.504 24.143 13.501 24.143 13.498 C 24.143 13.495 24.143 13.492 24.143 13.489 C 24.143 13.486 24.143 13.483 24.143 13.48 C 24.143 13.477 24.143 13.474 24.143 13.471 C 24.143 13.468 24.143 13.465 24.143 13.462 C 24.143 13.459 24.143 13.456 24.143 13.454 C 24.143 13.451 24.143 13.448 24.143 13.445 C 24.143 13.442 24.143 13.439 24.143 13.436 C 24.143 13.433 24.143 13.43 24.143 13.427 C 24.143 13.424 24.143 13.421 24.143 13.418 C 24.143 13.415 24.143 13.412 24.143 13.409 C 24.143 13.406 24.143 13.403 24.143 13.4 C 24.143 13.397 24.143 13.394 24.143 13.391 C 24.143 13.388 24.143 13.385 24.143 13.382 C 24.143 13.38 24.143 13.377 24.143 13.374 C 24.143 13.371 24.143 13.368 24.143 13.365 C 24.143 13.362 24.143 13.359 24.143 13.356 C 24.143 13.353 24.143 13.35 24.143 13.347 C 24.143 13.344 24.143 13.341 24.143 13.338 C 24.143 13.335 24.143 13.332 24.143 13.329 C 24.143 13.327 24.143 13.324 24.143 13.321 C 24.143 13.318 24.143 13.315 24.143 13.312 C 24.143 13.309 24.143 13.306 24.143 13.303 C 24.143 13.3 24.143 13.297 24.143 13.294 C 24.143 13.291 24.143 13.288 24.143 13.285 C 24.143 13.283 24.143 13.28 24.143 13.277 C 24.143 13.274 24.143 13.271 24.143 13.268 C 24.143 13.265 24.143 13.262 24.143 13.259 C 24.143 13.256 24.143 13.253 24.143 13.25 C 24.143 13.248 24.143 13.245 24.143 13.242 C 24.143 13.239 24.143 13.236 24.143 13.233 C 24.143 13.23 24.143 13.227 24.143 13.224 C 24.143 13.221 24.143 13.218 24.143 13.215 C 24.143 13.213 24.143 13.21 24.143 13.207 C 24.143 13.204 24.143 13.201 24.143 13.198 C 24.143 13.195 24.143 13.192 24.143 13.189 C 24.143 13.186 24.143 13.184 24.143 13.181 C 24.143 13.178 24.143 13.175 24.143 13.172 C 24.143 13.169 24.143 13.166 24.143 13.163 C 24.143 13.16 24.143 13.158 24.143 13.155 C 24.143 13.152 24.143 13.149 24.143 13.146 C 24.143 13.143 24.143 13.14 24.143 13.137 C 24.143 13.134 24.143 13.132 24.143 13.129 C 24.143 13.126 24.143 13.123 24.143 13.12 C 24.143 13.117 24.143 13.114 24.143 13.111 C 24.143 13.109 24.143 13.106 24.143 13.103 C 24.143 13.1 24.143 13.097 24.143 13.094 C 24.143 13.091 24.143 13.088 24.143 13.086 C 24.143 13.083 24.143 13.08 24.143 13.077 C 24.143 13.074 24.143 13.071 24.143 13.068 C 24.143 13.065 24.143 13.063 24.143 13.06 C 24.143 13.057 24.143 13.054 24.143 13.051 C 24.143 13.048 24.143 13.045 24.143 13.043 C 24.143 13.04 24.143 13.037 24.143 13.034 C 24.143 13.031 24.143 13.028 24.143 13.025 C 24.143 13.023 24.143 13.02 24.143 13.017 C 24.143 13.014 24.143 13.011 24.143 13.008 C 24.143 13.006 24.143 13.003 24.143 13 C 24.143 12.997 24.143 12.994 24.143 12.991 C 24.143 12.989 24.143 12.986 24.143 12.983 C 24.143 12.98 24.143 12.977 24.143 12.974 C 24.143 12.972 24.143 12.969 24.143 12.966 C 24.143 12.963 24.143 12.96 24.143 12.957 C 24.143 12.955 24.143 12.952 24.143 12.949 C 24.143 12.946 24.143 12.943 24.143 12.94 C 24.143 12.938 24.143 12.935 24.143 12.932 C 24.143 12.929 24.143 12.926 24.143 12.924 C 24.143 12.921 24.143 12.918 24.143 12.915 C 24.143 12.912 24.143 12.909 24.143 12.907 C 24.143 12.904 24.143 12.901 24.143 12.898 C 24.143 12.895 24.143 12.893 24.143 12.89 C 24.143 12.887 24.143 12.884 24.143 12.881 C 24.143 12.879 24.143 12.876 24.143 12.873 C 24.143 12.87 24.143 12.867 24.143 12.865 C 24.143 12.862 24.143 12.859 24.143 12.856 C 24.143 12.853 24.143 12.851 24.143 12.848 C 24.143 12.845 24.143 12.842 24.143 12.839 C 24.143 12.837 24.143 12.834 24.143 12.831 C 24.143 12.828 24.143 12.826 24.143 12.823 C 24.143 12.82 24.143 12.817 24.143 12.814 C 24.143 12.812 24.143 12.809 24.143 12.806 C 24.143 12.803 24.143 12.801 24.143 12.798 C 24.143 12.795 24.143 12.792 24.143 12.789 C 24.143 12.787 24.143 12.784 24.143 12.781 C 24.143 12.778 24.143 12.776 24.143 12.773 C 24.143 12.77 24.143 12.767 24.143 12.765 C 24.143 12.762 24.143 12.759 24.143 12.756 C 24.143 12.753 24.143 12.751 24.143 12.748 C 24.143 12.745 24.143 12.742 24.143 12.74 C 24.143 12.737 24.143 12.734 24.143 12.731 C 24.143 12.729 24.143 12.726 24.143 12.723 C 24.143 12.72 24.143 12.718 24.143 12.715 C 24.143 12.712 24.143 12.71 24.143 12.707 C 24.143 12.704 24.143 12.701 24.143 12.699 C 24.143 12.696 24.143 12.693 24.143 12.69 C 24.143 12.688 24.143 12.685 24.143 12.682 C 24.143 12.679 24.143 12.677 24.143 12.674 C 24.143 12.671 24.143 12.669 24.143 12.666 C 24.143 12.663 24.143 12.66 24.143 12.658 C 24.143 12.655 24.143 12.652 24.143 12.649 C 24.143 12.647 24.143 12.644 24.143 12.641 C 24.143 12.639 24.143 12.636 24.143 12.633 C 24.143 12.63 24.143 12.628 24.143 12.625 C 24.143 12.622 24.143 12.62 24.143 12.617 C 24.143 12.614 24.143 12.612 24.143 12.609 C 24.143 12.606 24.143 12.603 24.143 12.601 C 24.143 12.598 24.143 12.595 24.143 12.593 C 24.143 12.59 24.143 12.587 24.143 12.585 C 24.143 12.582 24.143 12.579 24.143 12.577 C 24.143 12.574 24.143 12.571 24.143 12.568 C 24.143 12.566 24.143 12.563 24.143 12.56 C 24.143 12.558 24.143 12.555 24.143 12.552 C 24.143 12.55 24.143 12.547 24.143 12.544 C 24.143 12.542 24.143 12.539 24.143 12.536 C 24.143 12.534 24.143 12.531 24.143 12.528 C 24.143 12.526 24.143 12.523 24.143 12.52 C 24.143 12.518 24.143 12.515 24.143 12.512 C 24.143 12.51 24.143 12.507 24.143 12.504 C 24.143 12.502 24.143 12.499 24.143 12.496 C 24.143 12.494 24.143 12.491 24.143 12.488 C 24.143 12.486 24.143 12.483 24.143 12.48 C 24.143 12.478 24.143 12.475 24.143 12.473 C 24.143 12.47 24.143 12.467 24.143 12.465 C 24.143 12.462 24.143 12.459 24.143 12.457 C 24.143 12.454 24.143 12.451 24.143 12.449 C 24.143 12.446 24.143 12.443 24.143 12.441 C 24.143 12.438 24.143 12.436 24.143 12.433 C 24.143 12.43 24.143 12.428 24.143 12.425 C 24.143 12.422 24.143 12.42 24.143 12.417 C 24.143 12.415 24.143 12.412 24.143 12.409 C 24.143 12.407 24.143 12.404 24.143 12.402 C 24.143 12.399 24.143 12.396 24.143 12.394 C 24.143 12.391 24.143 12.388 24.143 12.386 C 24.143 12.383 24.143 12.381 24.143 12.378 C 24.143 12.375 24.143 12.373 24.143 12.37 C 24.143 12.368 24.143 12.365 24.143 12.362 C 24.143 12.36 24.143 12.357 24.143 12.355 C 24.143 12.352 24.143 12.349 24.143 12.347 C 24.143 12.344 24.143 12.342 24.143 12.339 C 24.143 12.337 24.143 12.334 24.143 12.331 C 24.143 12.329 24.143 12.326 24.143 12.324 C 24.143 12.321 24.143 12.318 24.143 12.316 C 24.143 12.313 24.143 12.311 24.143 12.308 C 24.143 12.306 24.143 12.303 24.143 12.3 C 24.143 12.298 24.143 12.295 24.143 12.293 C 24.143 12.29 24.143 12.288 24.143 12.285 C 24.143 12.283 24.143 12.28 24.143 12.277 C 24.143 12.275 24.143 12.272 24.143 12.27 C 24.143 12.267 24.143 12.265 24.143 12.262 C 24.143 12.26 24.143 12.257 24.143 12.254 C 24.143 12.252 24.143 12.249 24.143 12.247 C 24.143 12.244 24.143 12.242 24.143 12.239 C 24.143 12.237 24.143 12.234 24.143 12.232 C 24.143 12.229 24.143 12.227 24.143 12.224 C 24.143 12.222 24.143 12.219 24.143 12.216 C 24.143 12.214 24.143 12.211 24.143 12.209 C 24.143 12.206 24.143 12.204 24.143 12.201 C 24.143 12.199 24.143 12.196 24.143 12.194 C 24.143 12.191 24.143 12.189 24.143 12.186 C 24.143 12.184 24.143 12.181 24.143 12.179 C 24.143 12.176 24.143 12.174 24.143 12.171 C 24.143 12.169 24.143 12.166 24.143 12.164 C 24.143 12.161 24.143 12.159 24.143 12.156 C 24.143 12.154 24.143 12.151 24.143 12.149 C 24.143 12.146 24.143 12.144 24.143 12.141 C 24.143 12.139 24.143 12.136 24.143 12.134 C 24.143 12.131 24.143 12.129 24.143 12.126 C 24.143 12.124 24.143 12.121 24.143 12.119 C 24.143 12.116 24.143 12.114 24.143 12.112 C 24.143 12.109 24.143 12.107 24.143 12.104 C 24.143 12.102 24.143 12.099 24.143 12.097 C 24.143 12.094 24.143 12.092 24.143 12.089 C 24.143 12.087 24.143 12.084 24.143 12.082 C 24.143 12.079 24.143 12.077 24.143 12.075 C 24.143 12.072 24.143 12.07 24.143 12.067 C 24.143 12.065 24.143 12.062 24.143 12.06 C 24.143 12.057 24.143 12.055 24.143 12.053 C 24.143 12.05 24.143 12.048 24.143 12.045 C 24.143 12.043 24.143 12.04 24.143 12.038 C 24.143 12.036 24.143 12.033 24.143 12.031 C 24.143 12.028 24.143 12.026 24.143 12.023 C 24.143 12.021 24.143 12.019 24.143 12.016 C 24.143 12.014 24.143 12.011 24.143 12.009 C 24.143 12.006 24.143 12.004 24.143 12.002 C 24.143 11.999 24.143 11.997 24.143 11.994 C 24.143 11.992 24.143 11.99 24.143 11.987 C 24.143 11.985 24.143 11.982 24.143 11.98 C 24.143 11.978 24.143 11.975 24.143 11.973 C 24.143 11.97 24.143 11.968 24.143 11.966 C 24.143 11.963 24.143 11.961 24.143 11.958 C 24.143 11.956 24.143 11.954 24.143 11.951 C 24.143 11.949 24.143 11.946 24.143 11.944 C 24.143 11.942 24.143 11.939 24.143 11.937 C 24.143 11.935 24.143 11.932 24.143 11.93 C 24.143 11.927 24.143 11.925 24.143 11.923 C 24.143 11.92 24.143 11.918 24.143 11.916 C 24.143 11.913 24.143 11.911 24.143 11.909 C 24.143 11.906 24.143 11.904 24.143 11.902 C 24.143 11.899 24.143 11.897 24.143 11.894 C 24.143 11.892 24.143 11.89 24.143 11.887 C 24.143 11.885 24.143 11.883 24.143 11.88 C 24.143 11.878 24.143 11.876 24.143 11.873 C 24.143 11.871 24.143 11.869 24.143 11.866 C 24.143 11.864 24.143 11.862 24.143 11.859 C 24.143 11.857 24.143 11.855 24.143 11.852 C 24.143 11.85 24.143 11.848 24.143 11.845 C 24.143 11.843 24.143 11.841 24.143 11.838 C 24.143 11.836 24.143 11.834 24.143 11.832 C 24.143 11.829 24.143 11.827 24.143 11.825 C 24.143 11.822 24.143 11.82 24.143 11.818 C 24.143 11.815 24.143 11.813 24.143 11.811 C 24.143 11.809 24.143 11.806 24.143 11.804 C 24.143 11.802 24.143 11.799 24.143 11.797 C 24.143 11.795 24.143 11.792 24.143 11.79 C 24.143 11.788 24.143 11.786 24.143 11.783 C 24.143 11.781 24.143 11.779 24.143 11.777 C 24.143 11.774 24.143 11.772 24.143 11.77 C 24.143 11.767 24.143 11.765 24.143 11.763 C 24.143 11.761 24.143 11.758 24.143 11.756 C 24.143 11.754 24.143 11.752 24.143 11.749 C 24.143 11.747 24.143 11.745 24.143 11.743 C 24.143 11.74 24.143 11.738 24.143 11.736 C 24.143 11.734 24.143 11.731 24.143 11.729 C 24.143 11.727 24.143 11.725 24.143 11.722 C 24.143 11.72 24.143 11.718 24.143 11.716 C 24.143 11.713 24.143 11.711 24.143 11.709 C 24.143 11.707 24.143 11.704 24.143 11.702 C 24.143 11.7 24.143 11.698 24.143 11.696 C 24.143 11.693 24.143 11.691 24.143 11.689 C 24.143 11.687 24.143 11.684 24.143 11.682 C 24.143 11.68 24.143 11.678 24.143 11.676 C 24.143 11.673 24.143 11.671 24.143 11.669 C 24.143 11.667 24.143 11.665 24.143 11.662 C 24.143 11.66 24.143 11.658 24.143 11.656 C 24.143 11.654 24.143 11.651 24.143 11.649 C 24.143 11.647 24.143 11.645 24.143 11.643 C 24.143 11.64 24.143 11.638 24.143 11.636 C 24.143 11.634 24.143 11.632 24.143 11.63 C 24.143 11.627 24.143 11.625 24.143 11.623 C 24.143 11.621 24.143 11.619 24.143 11.617 C 24.143 11.614 24.143 11.612 24.143 11.61 C 24.143 11.608 24.143 11.606 24.143 11.604 C 24.143 11.601 24.143 11.599 24.143 11.597 C 24.143 11.595 24.143 11.593 24.143 11.591 C 24.143 11.589 24.143 11.586 24.143 11.584 C 24.143 11.582 24.143 11.58 24.143 11.578 C 24.143 11.576 24.143 11.574 24.143 11.571 L 23.143 11.571 Z M 23.143 11.571 L 23.143 10.571 C 22.739 10.571 22.339 10.418 22.032 10.111 L 21.325 10.818 L 20.617 11.525 C 21.315 12.223 22.23 12.571 23.143 12.571 L 23.143 11.571 Z M 2 18 L 2 17 C 1.448 17 1 16.552 1 16 L 0 16 L -1 16 C -1 17.657 0.343 19 2 19 L 2 18 Z M 21.143 18 L 21.143 19 C 22.8 19 24.143 17.657 24.143 16 L 23.143 16 L 22.143 16 C 22.143 16.552 21.695 17 21.143 17 L 21.143 18 Z M 21.143 0 L 21.143 1 C 21.695 1 22.143 1.448 22.143 2 L 23.143 2 L 24.143 2 C 24.143 0.343 22.8 -1 21.143 -1 L 21.143 0 Z M 2 0 L 2 -1 C 0.343 -1 -1 0.343 -1 2 L 0 2 L 1 2 C 1 1.448 1.448 1 2 1 L 2 0 Z\" fill=\"currentColor\"></path>"
  },
  "pin": {
    "viewBox": "0 0 20 20",
    "w": 20,
    "h": 20,
    "body": "<g transform=\"translate(3.857 1)\"><path d=\"M 6.429 15.714 L 6.122 16.109 C 6.302 16.249 6.555 16.249 6.736 16.109 L 6.429 15.714 Z M 12.857 6.429 L 12.357 6.429 C 12.357 7.38 11.998 8.409 11.417 9.442 C 10.838 10.471 10.06 11.467 9.271 12.344 C 8.483 13.219 7.694 13.965 7.101 14.492 C 6.805 14.756 6.558 14.964 6.387 15.105 C 6.301 15.176 6.234 15.23 6.188 15.267 C 6.166 15.285 6.149 15.298 6.137 15.307 C 6.132 15.312 6.128 15.315 6.125 15.317 C 6.124 15.318 6.123 15.319 6.122 15.319 C 6.122 15.319 6.122 15.32 6.122 15.32 C 6.122 15.32 6.122 15.32 6.122 15.32 C 6.122 15.32 6.122 15.32 6.429 15.714 C 6.736 16.109 6.736 16.109 6.736 16.109 C 6.736 16.109 6.736 16.109 6.736 16.108 C 6.736 16.108 6.737 16.108 6.737 16.108 C 6.738 16.107 6.74 16.106 6.741 16.104 C 6.745 16.102 6.75 16.098 6.757 16.092 C 6.77 16.082 6.789 16.067 6.813 16.048 C 6.862 16.008 6.933 15.951 7.023 15.877 C 7.203 15.728 7.459 15.512 7.765 15.24 C 8.377 14.696 9.195 13.923 10.015 13.013 C 10.832 12.104 11.662 11.047 12.288 9.933 C 12.913 8.823 13.357 7.62 13.357 6.429 L 12.857 6.429 Z M 6.429 15.714 C 6.736 15.32 6.736 15.32 6.736 15.32 C 6.736 15.32 6.736 15.32 6.736 15.32 C 6.735 15.32 6.735 15.319 6.735 15.319 C 6.734 15.319 6.734 15.318 6.732 15.317 C 6.73 15.315 6.725 15.312 6.72 15.307 C 6.708 15.298 6.691 15.285 6.669 15.267 C 6.624 15.23 6.556 15.176 6.471 15.105 C 6.299 14.964 6.053 14.756 5.756 14.492 C 5.163 13.965 4.374 13.219 3.586 12.344 C 2.797 11.467 2.019 10.471 1.44 9.442 C 0.859 8.409 0.5 7.38 0.5 6.429 L 0 6.429 L -0.5 6.429 C -0.5 7.62 -0.056 8.823 0.569 9.933 C 1.196 11.047 2.025 12.104 2.843 13.013 C 3.662 13.923 4.48 14.696 5.092 15.24 C 5.398 15.512 5.654 15.728 5.834 15.877 C 5.924 15.951 5.995 16.008 6.044 16.048 C 6.069 16.067 6.087 16.082 6.101 16.092 C 6.107 16.098 6.112 16.102 6.116 16.104 C 6.117 16.106 6.119 16.107 6.12 16.108 C 6.12 16.108 6.121 16.108 6.121 16.108 C 6.121 16.109 6.121 16.109 6.121 16.109 C 6.121 16.109 6.122 16.109 6.429 15.714 Z M 0 6.429 L 0.5 6.429 C 0.5 3.203 3.203 0.5 6.429 0.5 L 6.429 0 L 6.429 -0.5 C 2.651 -0.5 -0.5 2.651 -0.5 6.429 L 0 6.429 Z M 6.429 0 L 6.429 0.5 C 9.654 0.5 12.357 3.203 12.357 6.429 L 12.857 6.429 L 13.357 6.429 C 13.357 2.651 10.206 -0.5 6.429 -0.5 L 6.429 0 Z\" fill=\"currentColor\"></path></g><g transform=\"translate(8.143 5.286)\"><path d=\"M 2.143 4.286 L 2.143 4.786 C 3.602 4.786 4.786 3.602 4.786 2.143 L 4.286 2.143 L 3.786 2.143 C 3.786 3.05 3.05 3.786 2.143 3.786 L 2.143 4.286 Z M 4.286 2.143 L 4.786 2.143 C 4.786 0.683 3.602 -0.5 2.143 -0.5 L 2.143 0 L 2.143 0.5 C 3.05 0.5 3.786 1.236 3.786 2.143 L 4.286 2.143 Z M 2.143 0 L 2.143 -0.5 C 0.683 -0.5 -0.5 0.683 -0.5 2.143 L 0 2.143 L 0.5 2.143 C 0.5 1.236 1.236 0.5 2.143 0.5 L 2.143 0 Z M 0 2.143 L -0.5 2.143 C -0.5 3.602 0.683 4.786 2.143 4.786 L 2.143 4.286 L 2.143 3.786 C 1.236 3.786 0.5 3.05 0.5 2.143 L 0 2.143 Z\" fill=\"currentColor\"></path></g>"
  },
  "pin-small": {
    "viewBox": "0 0 13 13",
    "w": 13,
    "h": 13,
    "body": "<g transform=\"translate(2 0)\"><path d=\"M 4.5 11 L 4.193 11.395 C 4.374 11.535 4.626 11.535 4.807 11.395 L 4.5 11 Z M 9 4.5 L 8.5 4.5 C 8.5 5.13 8.261 5.825 7.861 6.536 C 7.463 7.243 6.927 7.931 6.378 8.541 C 5.832 9.148 5.283 9.666 4.871 10.033 C 4.665 10.216 4.494 10.36 4.375 10.458 C 4.316 10.507 4.269 10.545 4.238 10.57 C 4.223 10.582 4.211 10.591 4.203 10.597 C 4.2 10.6 4.197 10.602 4.195 10.604 C 4.194 10.604 4.194 10.605 4.193 10.605 C 4.193 10.605 4.193 10.605 4.193 10.605 C 4.193 10.605 4.193 10.605 4.193 10.605 C 4.193 10.605 4.193 10.605 4.5 11 C 4.807 11.395 4.807 11.395 4.807 11.395 C 4.807 11.394 4.807 11.394 4.807 11.394 C 4.808 11.394 4.808 11.394 4.808 11.394 C 4.809 11.393 4.81 11.392 4.812 11.391 C 4.814 11.389 4.818 11.386 4.823 11.382 C 4.832 11.375 4.845 11.364 4.863 11.35 C 4.898 11.323 4.948 11.282 5.012 11.229 C 5.139 11.124 5.319 10.972 5.535 10.78 C 5.967 10.397 6.543 9.852 7.122 9.209 C 7.698 8.569 8.287 7.819 8.733 7.026 C 9.176 6.238 9.5 5.37 9.5 4.5 L 9 4.5 Z M 4.5 11 C 4.807 10.605 4.807 10.605 4.807 10.605 C 4.807 10.605 4.807 10.605 4.807 10.605 C 4.807 10.605 4.807 10.605 4.807 10.605 C 4.806 10.605 4.806 10.604 4.805 10.604 C 4.803 10.602 4.8 10.6 4.797 10.597 C 4.789 10.591 4.777 10.582 4.762 10.57 C 4.731 10.545 4.684 10.507 4.625 10.458 C 4.506 10.36 4.335 10.216 4.129 10.033 C 3.717 9.666 3.168 9.148 2.622 8.541 C 2.073 7.931 1.537 7.243 1.139 6.536 C 0.739 5.825 0.5 5.13 0.5 4.5 L 0 4.5 L -0.5 4.5 C -0.5 5.37 -0.176 6.238 0.267 7.026 C 0.713 7.819 1.302 8.569 1.878 9.209 C 2.457 9.852 3.033 10.397 3.465 10.78 C 3.681 10.972 3.861 11.124 3.988 11.229 C 4.052 11.282 4.102 11.323 4.137 11.35 C 4.155 11.364 4.168 11.375 4.177 11.382 C 4.182 11.386 4.186 11.389 4.188 11.391 C 4.19 11.392 4.191 11.393 4.192 11.394 C 4.192 11.394 4.192 11.394 4.193 11.394 C 4.193 11.394 4.193 11.394 4.193 11.395 C 4.193 11.395 4.193 11.395 4.5 11 Z M 0 4.5 L 0.5 4.5 C 0.5 2.325 2.325 0.5 4.5 0.5 L 4.5 0 L 4.5 -0.5 C 1.773 -0.5 -0.5 1.773 -0.5 4.5 L 0 4.5 Z M 4.5 0 L 4.5 0.5 C 6.675 0.5 8.5 2.325 8.5 4.5 L 9 4.5 L 9.5 4.5 C 9.5 1.773 7.227 -0.5 4.5 -0.5 L 4.5 0 Z\" fill=\"currentColor\"></path></g><g transform=\"translate(5 3)\"><path d=\"M 1.5 3 L 1.5 3.5 C 2.605 3.5 3.5 2.605 3.5 1.5 L 3 1.5 L 2.5 1.5 C 2.5 2.052 2.052 2.5 1.5 2.5 L 1.5 3 Z M 3 1.5 L 3.5 1.5 C 3.5 0.395 2.605 -0.5 1.5 -0.5 L 1.5 0 L 1.5 0.5 C 2.052 0.5 2.5 0.948 2.5 1.5 L 3 1.5 Z M 1.5 0 L 1.5 -0.5 C 0.395 -0.5 -0.5 0.395 -0.5 1.5 L 0 1.5 L 0.5 1.5 C 0.5 0.948 0.948 0.5 1.5 0.5 L 1.5 0 Z M 0 1.5 L -0.5 1.5 C -0.5 2.605 0.395 3.5 1.5 3.5 L 1.5 3 L 1.5 2.5 C 0.948 2.5 0.5 2.052 0.5 1.5 L 0 1.5 Z\" fill=\"currentColor\"/></g><g transform=\"translate(0 9.5)\"><path d=\"M 10.577 -0.5 C 10.301 -0.5 10.077 -0.276 10.077 0 C 10.077 0.276 10.301 0.5 10.577 0.5 L 10.577 0 L 10.577 -0.5 Z M 11.5 0 L 11.96 -0.197 C 11.881 -0.381 11.7 -0.5 11.5 -0.5 L 11.5 0 Z M 13 3.5 L 13 4 C 13.168 4 13.325 3.916 13.417 3.775 C 13.51 3.635 13.526 3.458 13.46 3.303 L 13 3.5 Z M 0 3.5 L -0.46 3.303 C -0.526 3.458 -0.51 3.635 -0.417 3.775 C -0.325 3.916 -0.168 4 0 4 L 0 3.5 Z M 1.5 0 L 1.5 -0.5 C 1.3 -0.5 1.119 -0.381 1.04 -0.197 L 1.5 0 Z M 2.423 0.5 C 2.699 0.5 2.923 0.276 2.923 0 C 2.923 -0.276 2.699 -0.5 2.423 -0.5 L 2.423 0 L 2.423 0.5 Z M 10.577 0 L 10.577 0.5 L 11.5 0.5 L 11.5 0 L 11.5 -0.5 L 10.577 -0.5 L 10.577 0 Z M 11.5 0 L 11.04 0.197 L 12.54 3.697 L 13 3.5 L 13.46 3.303 L 11.96 -0.197 L 11.5 0 Z M 13 3.5 L 13 3 L 0 3 L 0 3.5 L 0 4 L 13 4 L 13 3.5 Z M 0 3.5 L 0.46 3.697 L 1.96 0.197 L 1.5 0 L 1.04 -0.197 L -0.46 3.303 L 0 3.5 Z M 1.5 0 L 1.5 0.5 L 2.423 0.5 L 2.423 0 L 2.423 -0.5 L 1.5 -0.5 L 1.5 0 Z\" fill=\"currentColor\"/></g>"
  },
  "chevron": {
    "viewBox": "0 0 12 20",
    "w": 12,
    "h": 20,
    "body": "<path d=\"M 11.588 0.391 C 11.458 0.267 11.304 0.169 11.135 0.102 C 10.965 0.035 10.783 0 10.599 0 C 10.416 0 10.234 0.035 10.064 0.102 C 9.894 0.169 9.74 0.267 9.611 0.391 L 0.327 9.248 C 0.223 9.347 0.141 9.464 0.085 9.593 C 0.029 9.722 0 9.86 0 10 C 0 10.139 0.029 10.278 0.085 10.407 C 0.141 10.536 0.223 10.653 0.327 10.751 L 9.611 19.608 C 10.158 20.131 11.041 20.131 11.588 19.608 C 12.135 19.086 12.135 18.244 11.588 17.722 L 3.5 9.995 L 11.599 2.267 C 12.135 1.756 12.135 0.903 11.588 0.391 Z\" fill=\"currentColor\"></path>"
  },
  "seatmap-screen": {
    "viewBox": "0 0 316 32.493",
    "w": 316,
    "h": 32.493,
    "body": "<path d=\"M -1.799 27.827 C -4.375 28.821 -5.659 31.715 -4.665 34.291 C -3.672 36.868 -0.778 38.151 1.799 37.158 L 0 32.493 L -1.799 27.827 Z M 314.234 37.17 C 316.818 38.146 319.703 36.842 320.678 34.258 C 321.653 31.675 320.349 28.79 317.766 27.815 L 316 32.493 L 314.234 37.17 Z M 0 32.493 L 1.799 37.158 C 57.04 15.857 106.472 5.099 156.325 5.001 C 206.182 4.903 256.74 15.467 314.234 37.17 L 316 32.493 L 317.766 27.815 C 259.443 5.798 207.664 -5.1 156.305 -4.999 C 104.943 -4.898 54.284 6.203 -1.799 27.827 L 0 32.493 Z\" fill=\"currentColor\"></path>"
  }
};
function Icon({
  name,
  size,
  width,
  height,
  color,
  style,
  className = '',
  ...rest
}) {
  const g = GLYPHS[name];
  if (!g) return null;
  const w = width ?? size ?? g.w;
  const h = height ?? (size ? size * g.h / g.w : g.h);
  return /*#__PURE__*/React.createElement("svg", _extends({}, rest, {
    "aria-hidden": "true",
    className: className,
    width: w,
    height: h,
    viewBox: g.viewBox,
    fill: "none",
    style: {
      color,
      flexShrink: 0,
      display: 'block',
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: g.body
    }
  }));
}
const iconNames = Object.keys(GLYPHS);
Object.assign(__ds_scope, { Icon, iconNames, __ds_default_components_icons_Icon_fio49a: Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/Icon.jsx", error: String((e && e.message) || e) }); }

// components/booking/SeatMap.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 電影座位 — the screen arc plus the seat grid. */
function ScreenArc() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: 33,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "seatmap-screen",
    width: "100%",
    height: 32.493,
    color: "var(--accent)",
    preserveAspectRatio: "none",
    style: {
      width: '100%'
    }
  }));
}
function SeatMap({
  rows = 4,
  columns = 8,
  size = 'sm',
  taken = [],
  selected = [],
  onToggle,
  showScreen = true,
  style,
  ...rest
}) {
  const lg = size === 'lg';
  const width = lg ? columns * 44 + (columns - 1) * 8 : 316;
  const grid = [];
  for (let r = 0; r < rows; r += 1) {
    const seats = [];
    for (let c = 0; c < columns; c += 1) {
      const id = `${r + 1}-${c + 1}`;
      const state = taken.includes(id) ? 'taken' : selected.includes(id) ? 'selected' : 'available';
      seats.push(/*#__PURE__*/React.createElement(__ds_scope.Seat, {
        key: id,
        size: size,
        state: state,
        label: `${r + 1} 排 ${c + 1} 號`,
        onClick: onToggle ? () => onToggle(id) : undefined
      }));
    }
    grid.push(/*#__PURE__*/React.createElement("div", {
      key: r,
      style: {
        display: 'flex',
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center'
      }
    }, seats));
  }
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: '100%',
      maxWidth: width,
      display: 'flex',
      flexDirection: 'column',
      gap: 36,
      alignItems: 'center',
      ...style
    }
  }), showScreen && /*#__PURE__*/React.createElement(ScreenArc, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }
  }, grid));
}
Object.assign(__ds_scope, { SeatMap, __ds_default_components_booking_SeatMap_1ckaad9: SeatMap });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/SeatMap.jsx", error: String((e && e.message) || e) }); }

// components/forms/FieldBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* box — every field in the flow: search, cinema picker, plain text input.
   353x44, radius 5, no fill; a 1px grey ring at rest, a 2px cyan ring when the
   value is committed. */
function FieldBox({
  variant = 'select',
  value,
  placeholder,
  selected = false,
  onClick,
  style,
  ...rest
}) {
  const tone = selected ? 'var(--text-accent)' : 'var(--text-default)';
  const ring = selected ? 'var(--ring-2-selected)' : 'var(--ring-1)';
  const base = {
    width: '100%',
    maxWidth: 353,
    height: 44,
    borderRadius: 'var(--radius-sm)',
    boxShadow: ring,
    color: tone,
    background: 'transparent',
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    fontFamily: 'var(--font-tc)',
    fontWeight: 400,
    fontSize: 14,
    lineHeight: 1.2
  };
  const label = /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      color: value ? tone : 'var(--text-default)',
      textAlign: 'left'
    }
  }, value || placeholder);
  if (variant === 'search') {
    return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
      onClick: onClick,
      style: {
        ...base,
        gap: 12,
        padding: '2px 12px 2px 24px',
        ...style
      }
    }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "search",
      width: 18.014,
      height: 18.014
    }), label);
  }
  if (variant === 'input') {
    return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
      onClick: onClick,
      style: {
        ...base,
        gap: 10,
        padding: '8px 16px',
        ...style
      }
    }), label);
  }
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    onClick: onClick,
    style: {
      ...base,
      gap: 8,
      padding: '2px 12px 2px 24px',
      cursor: 'pointer',
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "pin",
    width: 20,
    height: 20
  }), label, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron",
    width: 12,
    height: 20,
    style: {
      transform: 'rotate(-90deg)'
    }
  }));
}
Object.assign(__ds_scope, { FieldBox, __ds_default_components_forms_FieldBox_n50uql: FieldBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/FieldBox.jsx", error: String((e && e.message) || e) }); }

// components/booking/BookingSheet.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 彈跳視窗 — the bottom sheet that turns a film into a booking. */
function SectionLabel({
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-tc)',
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.5,
      letterSpacing: '0.04em',
      color: 'var(--text-accent)',
      whiteSpace: 'nowrap'
    }
  }, children);
}
function BookingSheet({
  cinema = '台北長春國賓影城',
  dates = [{
    date: '4/10',
    day: '當日'
  }, {
    date: '4/11',
    day: '星期六'
  }, {
    date: '4/12',
    day: '星期日'
  }, {
    date: '4/13',
    day: '星期一'
  }, {
    date: '4/14',
    day: '星期二'
  }],
  selectedDate = 0,
  onSelectDate,
  formats = ['數位', 'D-Box'],
  selectedFormat = null,
  onSelectFormat,
  showtimes = [{
    time: '10:50',
    hall: '1廳 145席'
  }, {
    time: '11:50',
    hall: '1廳 145席'
  }, {
    time: '12:50',
    hall: '1廳 145席'
  }, {
    time: '13:50',
    hall: '1廳 145席'
  }, {
    time: '14:50',
    hall: '1廳 145席'
  }, {
    time: '20:00',
    hall: '1廳 145席'
  }],
  selectedShowtime = null,
  onSelectShowtime,
  onNext,
  onSelectCinema,
  style,
  ...rest
}) {
  const ready = selectedShowtime !== null && selectedShowtime !== undefined;
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: '100%',
      maxWidth: 393,
      borderRadius: '10px 10px 0 0',
      background: 'var(--surface-card)',
      padding: '32px 20px 28px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.FieldBox, {
    variant: "select",
    value: cinema,
    selected: true,
    onClick: onSelectCinema
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "\u9078\u64C7\u65E5\u671F"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      overflowX: 'auto',
      scrollbarWidth: 'none'
    }
  }, dates.map((d, i) => /*#__PURE__*/React.createElement(__ds_scope.DateChip, _extends({
    key: d.date
  }, d, {
    selected: i === selectedDate,
    onClick: () => onSelectDate && onSelectDate(i)
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "\u9078\u64C7\u7248\u672C"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, formats.map((f, i) => /*#__PURE__*/React.createElement(__ds_scope.FormatChip, {
    key: f,
    selected: i === selectedFormat,
    onClick: () => onSelectFormat && onSelectFormat(i)
  }, f)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "\u9078\u64C7\u5834\u6B21"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(91px, 1fr))',
      gap: 8
    }
  }, showtimes.map((s, i) => /*#__PURE__*/React.createElement(__ds_scope.ShowtimeChip, _extends({
    key: s.time
  }, s, {
    selected: i === selectedShowtime,
    onClick: () => onSelectShowtime && onSelectShowtime(i),
    style: {
      width: '100%'
    }
  }))))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: ready ? 'next' : 'disabled',
    onClick: onNext
  }, "\u4E0B\u4E00\u6B65"));
}
Object.assign(__ds_scope, { BookingSheet, __ds_default_components_booking_BookingSheet_m6mpsk: BookingSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/BookingSheet.jsx", error: String((e && e.message) || e) }); }

// components/icons/MinusIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Math / Sign - Minus — 24x24 frame, 12x0 stroke centred at (12,12). */
function MinusIcon({
  size = 24,
  color = 'currentColor',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({}, rest, {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    style: style
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 12h12",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round"
  }));
}
Object.assign(__ds_scope, { MinusIcon, __ds_default_components_icons_MinusIcon_8vs3p6: MinusIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/MinusIcon.jsx", error: String((e && e.message) || e) }); }

// components/icons/PlusIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Math / Sign - Plus — 24x24 frame, 12px cross centred at (12,12). */
function PlusIcon({
  size = 24,
  color = 'currentColor',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({}, rest, {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    style: style
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 12h12M12 6v12",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round"
  }));
}
Object.assign(__ds_scope, { PlusIcon, __ds_default_components_icons_PlusIcon_11b6l3m: PlusIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/PlusIcon.jsx", error: String((e && e.message) || e) }); }

// components/forms/SpinBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* spin box — the quantity control. Cyan when the row is active; grey and
   add-only when the count is still zero. */
function SpinBox({
  variant = 'default',
  onIncrement,
  onDecrement,
  style,
  ...rest
}) {
  const solo = variant === 'add-only';
  const btn = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    border: 0,
    background: 'transparent',
    cursor: 'pointer',
    color: 'var(--amb-white)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: 'fit-content',
      borderRadius: 'var(--radius-sm)',
      background: solo ? 'var(--action-disabled)' : 'var(--accent)',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      ...style
    }
  }), !solo && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u6E1B\u5C11",
    style: btn,
    onClick: onDecrement
  }, /*#__PURE__*/React.createElement(__ds_scope.MinusIcon, {
    size: 24
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u589E\u52A0",
    style: btn,
    onClick: onIncrement
  }, /*#__PURE__*/React.createElement(__ds_scope.PlusIcon, {
    size: 24
  })));
}
Object.assign(__ds_scope, { SpinBox, __ds_default_components_forms_SpinBox_v4umk3: SpinBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SpinBox.jsx", error: String((e && e.message) || e) }); }

// components/booking/TicketTypeRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 票種卡片 — one purchasable ticket line: count, name, price, quantity control. */
function TicketTypeRow({
  name = '國泰世華優惠',
  price = 300,
  count = 0,
  onIncrement,
  onDecrement,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: '100%',
      maxWidth: 353,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--surface-app)',
      padding: '4px 0',
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-control)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      fontFamily: 'var(--font-latin)',
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1,
      color: 'var(--brand)'
    }
  }, count), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      alignItems: 'center',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-tc)',
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1,
      color: 'var(--text-default)',
      whiteSpace: 'nowrap'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'right',
      fontFamily: 'var(--font-num)',
      fontWeight: 700,
      fontSize: 20,
      lineHeight: 1,
      color: 'var(--text-default)',
      whiteSpace: 'nowrap'
    }
  }, "$ ", price))), count > 0 ? /*#__PURE__*/React.createElement(__ds_scope.SpinBox, {
    onIncrement: onIncrement,
    onDecrement: onDecrement,
    style: {
      marginLeft: 12
    }
  }) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u589E\u52A0",
    onClick: onIncrement,
    style: {
      width: 44,
      height: 44,
      marginLeft: 12,
      flexShrink: 0,
      borderRadius: 'var(--radius-sm)',
      background: 'var(--accent)',
      border: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--amb-white)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.PlusIcon, {
    size: 24
  })));
}
Object.assign(__ds_scope, { TicketTypeRow, CountBadge: __ds_scope.CountBadge, __ds_default_components_booking_TicketTypeRow_1nqsjzk: TicketTypeRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/booking/TicketTypeRow.jsx", error: String((e && e.message) || e) }); }

// components/icons/QuestionIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Icons/Phosphor/Security/Question — 32x32 frame, 26x26 ring at (3,3),
    3x3 dot at (14.5,21), 9x10 hook at (11.5,9). */
function QuestionIcon({
  size = 32,
  color = 'currentColor',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({}, rest, {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    style: style
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "16",
    r: "13",
    stroke: color,
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M11.5 13a4.5 4.5 0 1 1 4.5 5v1",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "22.5",
    r: "1.5",
    fill: color
  }));
}
Object.assign(__ds_scope, { QuestionIcon, __ds_default_components_icons_QuestionIcon_1g0i5l2: QuestionIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/QuestionIcon.jsx", error: String((e && e.message) || e) }); }

// components/icons/TicketIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** eCommerce / Ticket — 24x24 frame, 18x14 ticket body at (3,5). */
function TicketIcon({
  size = 24,
  color = 'currentColor',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({}, rest, {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    style: style
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 7.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V9a3 3 0 0 0 0 6v1.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V15a3 3 0 0 0 0-6V7.5Z",
    stroke: color,
    strokeWidth: "1.5",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.5 5.5v13",
    stroke: color,
    strokeWidth: "1.5",
    strokeDasharray: "2 2"
  }));
}
Object.assign(__ds_scope, { TicketIcon, __ds_default_components_icons_TicketIcon_1we0c36: TicketIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/TicketIcon.jsx", error: String((e && e.message) || e) }); }

// components/icons/icon-data.js
try { (() => {
/* Generated from the SVGs exported out of the source .fig (assets/icons/).
   Kept in sync with the GLYPHS map inside Icon.jsx; used by static cards that
   cannot load the compiled bundle. */
window.AmbIconData = {
  "home": {
    "viewBox": "0 0 20 18.810",
    "w": 20,
    "h": 18.81,
    "body": "<path d=\"M 20 9.318 L 19.5 9.314 L 19.5 9.318 L 20 9.318 Z M 19.508 8.247 L 19.836 7.871 L 19.835 7.87 L 19.508 8.247 Z M 10 0 L 10.328 -0.378 C 10.14 -0.541 9.86 -0.541 9.672 -0.378 L 10 0 Z M 0.492 8.247 L 0.165 7.87 L 0.164 7.871 L 0.492 8.247 Z M 0 9.318 L 0.5 9.318 L 0.5 9.315 L 0 9.318 Z M 19.549 18.386 L 19.207 18.022 L 19.207 18.022 L 19.549 18.386 Z M 20 9.318 L 20.5 9.322 C 20.502 9.047 20.443 8.775 20.328 8.525 L 19.874 8.734 L 19.419 8.943 C 19.474 9.061 19.501 9.188 19.5 9.314 L 20 9.318 Z M 19.874 8.734 L 20.328 8.525 C 20.213 8.275 20.045 8.052 19.836 7.871 L 19.508 8.247 L 19.179 8.624 C 19.284 8.715 19.365 8.824 19.419 8.943 L 19.874 8.734 Z M 19.508 8.247 L 19.835 7.87 L 10.328 -0.378 L 10 0 L 9.672 0.378 L 19.18 8.625 L 19.508 8.247 Z M 10 0 L 9.672 -0.378 L 0.165 7.87 L 0.492 8.247 L 0.82 8.625 L 10.328 0.378 L 10 0 Z M 0.492 8.247 L 0.164 7.871 C -0.045 8.052 -0.213 8.275 -0.328 8.525 L 0.126 8.734 L 0.581 8.943 C 0.635 8.824 0.716 8.715 0.821 8.624 L 0.492 8.247 Z M 0.126 8.734 L -0.328 8.525 C -0.443 8.775 -0.502 9.047 -0.5 9.322 L 0 9.318 L 0.5 9.315 C 0.499 9.188 0.526 9.061 0.581 8.943 L 0.126 8.734 Z M 0 9.318 L -0.5 9.318 L -0.5 17.363 L 0 17.363 L 0.5 17.363 L 0.5 9.318 L 0 9.318 Z M 0 17.363 L -0.5 17.363 C -0.5 17.889 -0.277 18.388 0.108 18.75 L 0.451 18.386 L 0.793 18.022 C 0.602 17.842 0.5 17.604 0.5 17.363 L 0 17.363 Z M 0.451 18.386 L 0.108 18.75 C 0.492 19.112 1.007 19.31 1.538 19.31 L 1.538 18.81 L 1.538 18.31 C 1.254 18.31 0.986 18.203 0.793 18.022 L 0.451 18.386 Z M 1.538 18.81 L 1.538 19.31 L 18.462 19.31 L 18.462 18.81 L 18.462 18.31 L 1.538 18.31 L 1.538 18.81 Z M 18.462 18.81 L 18.462 19.31 C 18.993 19.31 19.508 19.112 19.892 18.75 L 19.549 18.386 L 19.207 18.022 C 19.014 18.203 18.746 18.31 18.462 18.31 L 18.462 18.81 Z M 19.549 18.386 L 19.892 18.75 C 20.277 18.388 20.5 17.889 20.5 17.363 L 20 17.363 L 19.5 17.363 C 19.5 17.604 19.399 17.842 19.207 18.022 L 19.549 18.386 Z M 20 17.363 L 20.5 17.363 L 20.5 9.318 L 20 9.318 L 19.5 9.318 L 19.5 17.363 L 20 17.363 Z\" fill=\"currentColor\"></path>"
  },
  "tickets-back": {
    "viewBox": "0 0 16.154 16.310",
    "w": 16.154,
    "h": 16.31,
    "body": "<path d=\"M 14.615 0 L 14.615 -0.5 L 1.538 -0.5 L 1.538 0 L 1.538 0.5 L 14.615 0.5 L 14.615 0 Z M 1.538 0 L 1.538 -0.5 C 0.408 -0.5 -0.5 0.424 -0.5 1.553 L 0 1.553 L 0.5 1.553 C 0.5 0.967 0.969 0.5 1.538 0.5 L 1.538 0 Z M 0 1.553 L -0.5 1.553 L -0.5 14.756 L 0 14.756 L 0.5 14.756 L 0.5 1.553 L 0 1.553 Z M 0 14.756 L -0.5 14.756 C -0.5 15.886 0.408 16.81 1.538 16.81 L 1.538 16.31 L 1.538 15.81 C 0.969 15.81 0.5 15.343 0.5 14.756 L 0 14.756 Z M 1.538 16.31 L 1.538 16.81 L 14.615 16.81 L 14.615 16.31 L 14.615 15.81 L 1.538 15.81 L 1.538 16.31 Z M 14.615 16.31 L 14.615 16.81 C 15.746 16.81 16.654 15.886 16.654 14.756 L 16.154 14.756 L 15.654 14.756 C 15.654 15.343 15.184 15.81 14.615 15.81 L 14.615 16.31 Z M 16.154 14.756 L 16.654 14.756 L 16.654 1.553 L 16.154 1.553 L 15.654 1.553 L 15.654 14.756 L 16.154 14.756 Z M 16.154 1.553 L 16.654 1.553 C 16.654 0.424 15.746 -0.5 14.615 -0.5 L 14.615 0 L 14.615 0.5 C 15.184 0.5 15.654 0.967 15.654 1.553 L 16.154 1.553 Z\" fill=\"currentColor\"></path>"
  },
  "tickets-front": {
    "viewBox": "0 0 15.385 15.533",
    "w": 15.385,
    "h": 15.533,
    "body": "<path d=\"M 15.885 0 C 15.885 -0.276 15.661 -0.5 15.385 -0.5 C 15.108 -0.5 14.885 -0.276 14.885 0 L 15.385 0 L 15.885 0 Z M 0 15.033 C -0.276 15.033 -0.5 15.257 -0.5 15.533 C -0.5 15.809 -0.276 16.033 0 16.033 L 0 15.533 L 0 15.033 Z M 15.385 0 L 14.885 0 L 14.885 13.98 L 15.385 13.98 L 15.885 13.98 L 15.885 0 L 15.385 0 Z M 15.385 13.98 L 14.885 13.98 C 14.885 14.261 14.774 14.529 14.579 14.726 L 14.934 15.078 L 15.289 15.43 C 15.671 15.045 15.885 14.523 15.885 13.98 L 15.385 13.98 Z M 14.934 15.078 L 14.579 14.726 C 14.384 14.923 14.12 15.033 13.846 15.033 L 13.846 15.533 L 13.846 16.033 C 14.388 16.033 14.907 15.815 15.289 15.43 L 14.934 15.078 Z M 13.846 15.533 L 13.846 15.033 L 0 15.033 L 0 15.533 L 0 16.033 L 13.846 16.033 L 13.846 15.533 Z\" fill=\"currentColor\"></path>"
  },
  "search": {
    "viewBox": "0 0 23 23",
    "w": 23,
    "h": 23,
    "body": "<path d=\"M 22.293 23.707 C 22.683 24.098 23.317 24.098 23.707 23.707 C 24.098 23.317 24.098 22.683 23.707 22.293 L 23 23 L 22.293 23.707 Z M 10.222 20.444 L 10.222 19.444 C 5.129 19.444 1 15.316 1 10.222 L 0 10.222 L -1 10.222 C -1 16.42 4.024 21.444 10.222 21.444 L 10.222 20.444 Z M 0 10.222 L 1 10.222 C 1 5.129 5.129 1 10.222 1 L 10.222 0 L 10.222 -1 C 4.024 -1 -1 4.024 -1 10.222 L 0 10.222 Z M 10.222 0 L 10.222 1 C 15.316 1 19.444 5.129 19.444 10.222 L 20.444 10.222 L 21.444 10.222 C 21.444 4.024 16.42 -1 10.222 -1 L 10.222 0 Z M 20.444 10.222 L 19.444 10.222 C 19.444 12.769 18.413 15.073 16.743 16.743 L 17.45 17.45 L 18.158 18.158 C 20.187 16.128 21.444 13.321 21.444 10.222 L 20.444 10.222 Z M 17.45 17.45 L 16.743 16.743 C 15.073 18.413 12.769 19.444 10.222 19.444 L 10.222 20.444 L 10.222 21.444 C 13.321 21.444 16.128 20.187 18.158 18.158 L 17.45 17.45 Z M 17.45 17.45 L 16.743 18.158 L 22.293 23.707 L 23 23 L 23.707 22.293 L 18.158 16.743 L 17.45 17.45 Z\" fill=\"currentColor\"></path>"
  },
  "heart": {
    "viewBox": "0 0 26 23",
    "w": 26,
    "h": 23,
    "body": "<path d=\"M 23.77 12.579 L 23.074 11.86 L 23.074 11.86 L 23.77 12.579 Z M 2.23 12.579 L 2.926 11.86 L 2.23 12.579 Z M 2.23 2.158 L 1.535 1.44 L 2.23 2.158 Z M 13 2.158 L 12.305 2.877 C 12.692 3.252 13.308 3.252 13.695 2.877 L 13 2.158 Z M 23.77 2.158 L 24.465 1.44 L 23.77 2.158 Z M 14.391 21.654 L 13.695 20.936 L 14.391 21.654 Z M 11.609 21.654 L 10.914 22.373 L 11.609 21.654 Z M 23.77 12.579 L 23.074 11.86 L 13.695 20.936 L 14.391 21.654 L 15.086 22.373 L 24.465 13.298 L 23.77 12.579 Z M 11.609 21.654 L 12.305 20.936 L 2.926 11.86 L 2.23 12.579 L 1.535 13.298 L 10.914 22.373 L 11.609 21.654 Z M 2.23 2.158 L 1.535 1.44 C -1.845 4.71 -1.845 10.027 1.535 13.298 L 2.23 12.579 L 2.926 11.86 C 0.358 9.376 0.358 5.362 2.926 2.877 L 2.23 2.158 Z M 13 2.158 L 13.695 1.44 C 10.334 -1.813 4.897 -1.813 1.535 1.44 L 2.23 2.158 L 2.926 2.877 C 5.512 0.374 9.718 0.374 12.305 2.877 L 13 2.158 Z M 23.77 2.158 L 24.465 1.44 C 21.103 -1.813 15.666 -1.813 12.305 1.44 L 13 2.158 L 13.695 2.877 C 16.282 0.374 20.488 0.374 23.074 2.877 L 23.77 2.158 Z M 23.77 12.579 L 24.465 13.298 C 27.845 10.027 27.845 4.71 24.465 1.44 L 23.77 2.158 L 23.074 2.877 C 25.642 5.362 25.642 9.376 23.074 11.86 L 23.77 12.579 Z M 14.391 21.654 L 13.695 20.936 C 13.308 21.311 12.692 21.311 12.305 20.936 L 11.609 21.654 L 10.914 22.373 C 12.077 23.498 13.923 23.498 15.086 22.373 L 14.391 21.654 Z\" fill=\"currentColor\"></path>"
  },
  "brand-ticket": {
    "viewBox": "0 0 23.143 18",
    "w": 23.143,
    "h": 18,
    "body": "<path d=\"M 0 6.429 L -1 6.429 C -1 6.981 -0.552 7.429 0 7.429 L 0 6.429 Z M 0 11.571 L 0 10.571 C -0.552 10.571 -1 11.019 -1 11.571 L 0 11.571 Z M 23.143 6.429 L 23.143 7.429 C 23.695 7.429 24.143 6.981 24.143 6.429 L 23.143 6.429 Z M 23.143 11.571 L 24.143 11.571 C 24.143 11.019 23.695 10.571 23.143 10.571 L 23.143 11.571 Z M 2 0 L 2 1 L 9 1 L 9 0 L 9 -1 L 2 -1 L 2 0 Z M 9 0 L 9 1 L 21.143 1 L 21.143 0 L 21.143 -1 L 9 -1 L 9 0 Z M 21.143 18 L 21.143 17 L 9 17 L 9 18 L 9 19 L 21.143 19 L 21.143 18 Z M 9 18 L 9 17 L 2 17 L 2 18 L 2 19 L 9 19 L 9 18 Z M 9 0 L 8 0 L 8 18 L 9 18 L 10 18 L 10 0 L 9 0 Z M 1.818 7.182 L 1.111 7.889 C 1.725 8.503 1.725 9.497 1.111 10.111 L 1.818 10.818 L 2.525 11.525 C 3.92 10.131 3.92 7.869 2.525 6.475 L 1.818 7.182 Z M 21.325 10.818 L 22.032 10.111 C 21.418 9.497 21.418 8.503 22.032 7.889 L 21.325 7.182 L 20.617 6.475 C 19.223 7.869 19.223 10.131 20.617 11.525 L 21.325 10.818 Z M 0 6.429 L 0 7.429 C 0.404 7.429 0.804 7.582 1.111 7.889 L 1.818 7.182 L 2.525 6.475 C 1.828 5.777 0.912 5.429 0 5.429 L 0 6.429 Z M 0 6.429 L 1 6.429 L 1 2 L 0 2 L -1 2 L -1 6.429 L 0 6.429 Z M 0 16 L 1 16 L 1 11.571 L 0 11.571 L -1 11.571 L -1 16 L 0 16 Z M 1.818 10.818 L 1.111 10.111 C 0.804 10.418 0.404 10.571 0 10.571 L 0 11.571 L 0 12.571 C 0.912 12.571 1.828 12.223 2.525 11.525 L 1.818 10.818 Z M 21.325 7.182 L 22.032 7.889 C 22.339 7.582 22.739 7.429 23.143 7.429 L 23.143 6.429 L 23.143 5.429 C 22.23 5.429 21.315 5.777 20.617 6.475 L 21.325 7.182 Z M 23.143 2 L 22.143 2 L 22.143 6.429 L 23.143 6.429 L 24.143 6.429 L 24.143 2 L 23.143 2 Z M 23.143 11.571 L 22.143 11.571 C 22.143 11.574 22.143 11.576 22.143 11.578 C 22.143 11.58 22.143 11.582 22.143 11.584 C 22.143 11.586 22.143 11.589 22.143 11.591 C 22.143 11.593 22.143 11.595 22.143 11.597 C 22.143 11.599 22.143 11.601 22.143 11.604 C 22.143 11.606 22.143 11.608 22.143 11.61 C 22.143 11.612 22.143 11.614 22.143 11.617 C 22.143 11.619 22.143 11.621 22.143 11.623 C 22.143 11.625 22.143 11.627 22.143 11.63 C 22.143 11.632 22.143 11.634 22.143 11.636 C 22.143 11.638 22.143 11.64 22.143 11.643 C 22.143 11.645 22.143 11.647 22.143 11.649 C 22.143 11.651 22.143 11.654 22.143 11.656 C 22.143 11.658 22.143 11.66 22.143 11.662 C 22.143 11.665 22.143 11.667 22.143 11.669 C 22.143 11.671 22.143 11.673 22.143 11.676 C 22.143 11.678 22.143 11.68 22.143 11.682 C 22.143 11.684 22.143 11.687 22.143 11.689 C 22.143 11.691 22.143 11.693 22.143 11.696 C 22.143 11.698 22.143 11.7 22.143 11.702 C 22.143 11.704 22.143 11.707 22.143 11.709 C 22.143 11.711 22.143 11.713 22.143 11.716 C 22.143 11.718 22.143 11.72 22.143 11.722 C 22.143 11.725 22.143 11.727 22.143 11.729 C 22.143 11.731 22.143 11.734 22.143 11.736 C 22.143 11.738 22.143 11.74 22.143 11.743 C 22.143 11.745 22.143 11.747 22.143 11.749 C 22.143 11.752 22.143 11.754 22.143 11.756 C 22.143 11.758 22.143 11.761 22.143 11.763 C 22.143 11.765 22.143 11.767 22.143 11.77 C 22.143 11.772 22.143 11.774 22.143 11.777 C 22.143 11.779 22.143 11.781 22.143 11.783 C 22.143 11.786 22.143 11.788 22.143 11.79 C 22.143 11.792 22.143 11.795 22.143 11.797 C 22.143 11.799 22.143 11.802 22.143 11.804 C 22.143 11.806 22.143 11.809 22.143 11.811 C 22.143 11.813 22.143 11.815 22.143 11.818 C 22.143 11.82 22.143 11.822 22.143 11.825 C 22.143 11.827 22.143 11.829 22.143 11.832 C 22.143 11.834 22.143 11.836 22.143 11.838 C 22.143 11.841 22.143 11.843 22.143 11.845 C 22.143 11.848 22.143 11.85 22.143 11.852 C 22.143 11.855 22.143 11.857 22.143 11.859 C 22.143 11.862 22.143 11.864 22.143 11.866 C 22.143 11.869 22.143 11.871 22.143 11.873 C 22.143 11.876 22.143 11.878 22.143 11.88 C 22.143 11.883 22.143 11.885 22.143 11.887 C 22.143 11.89 22.143 11.892 22.143 11.894 C 22.143 11.897 22.143 11.899 22.143 11.902 C 22.143 11.904 22.143 11.906 22.143 11.909 C 22.143 11.911 22.143 11.913 22.143 11.916 C 22.143 11.918 22.143 11.92 22.143 11.923 C 22.143 11.925 22.143 11.927 22.143 11.93 C 22.143 11.932 22.143 11.935 22.143 11.937 C 22.143 11.939 22.143 11.942 22.143 11.944 C 22.143 11.946 22.143 11.949 22.143 11.951 C 22.143 11.954 22.143 11.956 22.143 11.958 C 22.143 11.961 22.143 11.963 22.143 11.966 C 22.143 11.968 22.143 11.97 22.143 11.973 C 22.143 11.975 22.143 11.978 22.143 11.98 C 22.143 11.982 22.143 11.985 22.143 11.987 C 22.143 11.99 22.143 11.992 22.143 11.994 C 22.143 11.997 22.143 11.999 22.143 12.002 C 22.143 12.004 22.143 12.006 22.143 12.009 C 22.143 12.011 22.143 12.014 22.143 12.016 C 22.143 12.019 22.143 12.021 22.143 12.023 C 22.143 12.026 22.143 12.028 22.143 12.031 C 22.143 12.033 22.143 12.036 22.143 12.038 C 22.143 12.04 22.143 12.043 22.143 12.045 C 22.143 12.048 22.143 12.05 22.143 12.053 C 22.143 12.055 22.143 12.057 22.143 12.06 C 22.143 12.062 22.143 12.065 22.143 12.067 C 22.143 12.07 22.143 12.072 22.143 12.075 C 22.143 12.077 22.143 12.079 22.143 12.082 C 22.143 12.084 22.143 12.087 22.143 12.089 C 22.143 12.092 22.143 12.094 22.143 12.097 C 22.143 12.099 22.143 12.102 22.143 12.104 C 22.143 12.107 22.143 12.109 22.143 12.112 C 22.143 12.114 22.143 12.116 22.143 12.119 C 22.143 12.121 22.143 12.124 22.143 12.126 C 22.143 12.129 22.143 12.131 22.143 12.134 C 22.143 12.136 22.143 12.139 22.143 12.141 C 22.143 12.144 22.143 12.146 22.143 12.149 C 22.143 12.151 22.143 12.154 22.143 12.156 C 22.143 12.159 22.143 12.161 22.143 12.164 C 22.143 12.166 22.143 12.169 22.143 12.171 C 22.143 12.174 22.143 12.176 22.143 12.179 C 22.143 12.181 22.143 12.184 22.143 12.186 C 22.143 12.189 22.143 12.191 22.143 12.194 C 22.143 12.196 22.143 12.199 22.143 12.201 C 22.143 12.204 22.143 12.206 22.143 12.209 C 22.143 12.211 22.143 12.214 22.143 12.216 C 22.143 12.219 22.143 12.222 22.143 12.224 C 22.143 12.227 22.143 12.229 22.143 12.232 C 22.143 12.234 22.143 12.237 22.143 12.239 C 22.143 12.242 22.143 12.244 22.143 12.247 C 22.143 12.249 22.143 12.252 22.143 12.254 C 22.143 12.257 22.143 12.26 22.143 12.262 C 22.143 12.265 22.143 12.267 22.143 12.27 C 22.143 12.272 22.143 12.275 22.143 12.277 C 22.143 12.28 22.143 12.283 22.143 12.285 C 22.143 12.288 22.143 12.29 22.143 12.293 C 22.143 12.295 22.143 12.298 22.143 12.3 C 22.143 12.303 22.143 12.306 22.143 12.308 C 22.143 12.311 22.143 12.313 22.143 12.316 C 22.143 12.318 22.143 12.321 22.143 12.324 C 22.143 12.326 22.143 12.329 22.143 12.331 C 22.143 12.334 22.143 12.337 22.143 12.339 C 22.143 12.342 22.143 12.344 22.143 12.347 C 22.143 12.349 22.143 12.352 22.143 12.355 C 22.143 12.357 22.143 12.36 22.143 12.362 C 22.143 12.365 22.143 12.368 22.143 12.37 C 22.143 12.373 22.143 12.375 22.143 12.378 C 22.143 12.381 22.143 12.383 22.143 12.386 C 22.143 12.388 22.143 12.391 22.143 12.394 C 22.143 12.396 22.143 12.399 22.143 12.402 C 22.143 12.404 22.143 12.407 22.143 12.409 C 22.143 12.412 22.143 12.415 22.143 12.417 C 22.143 12.42 22.143 12.422 22.143 12.425 C 22.143 12.428 22.143 12.43 22.143 12.433 C 22.143 12.436 22.143 12.438 22.143 12.441 C 22.143 12.443 22.143 12.446 22.143 12.449 C 22.143 12.451 22.143 12.454 22.143 12.457 C 22.143 12.459 22.143 12.462 22.143 12.465 C 22.143 12.467 22.143 12.47 22.143 12.473 C 22.143 12.475 22.143 12.478 22.143 12.48 C 22.143 12.483 22.143 12.486 22.143 12.488 C 22.143 12.491 22.143 12.494 22.143 12.496 C 22.143 12.499 22.143 12.502 22.143 12.504 C 22.143 12.507 22.143 12.51 22.143 12.512 C 22.143 12.515 22.143 12.518 22.143 12.52 C 22.143 12.523 22.143 12.526 22.143 12.528 C 22.143 12.531 22.143 12.534 22.143 12.536 C 22.143 12.539 22.143 12.542 22.143 12.544 C 22.143 12.547 22.143 12.55 22.143 12.552 C 22.143 12.555 22.143 12.558 22.143 12.56 C 22.143 12.563 22.143 12.566 22.143 12.568 C 22.143 12.571 22.143 12.574 22.143 12.577 C 22.143 12.579 22.143 12.582 22.143 12.585 C 22.143 12.587 22.143 12.59 22.143 12.593 C 22.143 12.595 22.143 12.598 22.143 12.601 C 22.143 12.603 22.143 12.606 22.143 12.609 C 22.143 12.612 22.143 12.614 22.143 12.617 C 22.143 12.62 22.143 12.622 22.143 12.625 C 22.143 12.628 22.143 12.63 22.143 12.633 C 22.143 12.636 22.143 12.639 22.143 12.641 C 22.143 12.644 22.143 12.647 22.143 12.649 C 22.143 12.652 22.143 12.655 22.143 12.658 C 22.143 12.66 22.143 12.663 22.143 12.666 C 22.143 12.669 22.143 12.671 22.143 12.674 C 22.143 12.677 22.143 12.679 22.143 12.682 C 22.143 12.685 22.143 12.688 22.143 12.69 C 22.143 12.693 22.143 12.696 22.143 12.699 C 22.143 12.701 22.143 12.704 22.143 12.707 C 22.143 12.71 22.143 12.712 22.143 12.715 C 22.143 12.718 22.143 12.72 22.143 12.723 C 22.143 12.726 22.143 12.729 22.143 12.731 C 22.143 12.734 22.143 12.737 22.143 12.74 C 22.143 12.742 22.143 12.745 22.143 12.748 C 22.143 12.751 22.143 12.753 22.143 12.756 C 22.143 12.759 22.143 12.762 22.143 12.765 C 22.143 12.767 22.143 12.77 22.143 12.773 C 22.143 12.776 22.143 12.778 22.143 12.781 C 22.143 12.784 22.143 12.787 22.143 12.789 C 22.143 12.792 22.143 12.795 22.143 12.798 C 22.143 12.801 22.143 12.803 22.143 12.806 C 22.143 12.809 22.143 12.812 22.143 12.814 C 22.143 12.817 22.143 12.82 22.143 12.823 C 22.143 12.826 22.143 12.828 22.143 12.831 C 22.143 12.834 22.143 12.837 22.143 12.839 C 22.143 12.842 22.143 12.845 22.143 12.848 C 22.143 12.851 22.143 12.853 22.143 12.856 C 22.143 12.859 22.143 12.862 22.143 12.865 C 22.143 12.867 22.143 12.87 22.143 12.873 C 22.143 12.876 22.143 12.879 22.143 12.881 C 22.143 12.884 22.143 12.887 22.143 12.89 C 22.143 12.893 22.143 12.895 22.143 12.898 C 22.143 12.901 22.143 12.904 22.143 12.907 C 22.143 12.909 22.143 12.912 22.143 12.915 C 22.143 12.918 22.143 12.921 22.143 12.924 C 22.143 12.926 22.143 12.929 22.143 12.932 C 22.143 12.935 22.143 12.938 22.143 12.94 C 22.143 12.943 22.143 12.946 22.143 12.949 C 22.143 12.952 22.143 12.955 22.143 12.957 C 22.143 12.96 22.143 12.963 22.143 12.966 C 22.143 12.969 22.143 12.972 22.143 12.974 C 22.143 12.977 22.143 12.98 22.143 12.983 C 22.143 12.986 22.143 12.989 22.143 12.991 C 22.143 12.994 22.143 12.997 22.143 13 C 22.143 13.003 22.143 13.006 22.143 13.008 C 22.143 13.011 22.143 13.014 22.143 13.017 C 22.143 13.02 22.143 13.023 22.143 13.025 C 22.143 13.028 22.143 13.031 22.143 13.034 C 22.143 13.037 22.143 13.04 22.143 13.043 C 22.143 13.045 22.143 13.048 22.143 13.051 C 22.143 13.054 22.143 13.057 22.143 13.06 C 22.143 13.063 22.143 13.065 22.143 13.068 C 22.143 13.071 22.143 13.074 22.143 13.077 C 22.143 13.08 22.143 13.083 22.143 13.086 C 22.143 13.088 22.143 13.091 22.143 13.094 C 22.143 13.097 22.143 13.1 22.143 13.103 C 22.143 13.106 22.143 13.109 22.143 13.111 C 22.143 13.114 22.143 13.117 22.143 13.12 C 22.143 13.123 22.143 13.126 22.143 13.129 C 22.143 13.132 22.143 13.134 22.143 13.137 C 22.143 13.14 22.143 13.143 22.143 13.146 C 22.143 13.149 22.143 13.152 22.143 13.155 C 22.143 13.158 22.143 13.16 22.143 13.163 C 22.143 13.166 22.143 13.169 22.143 13.172 C 22.143 13.175 22.143 13.178 22.143 13.181 C 22.143 13.184 22.143 13.186 22.143 13.189 C 22.143 13.192 22.143 13.195 22.143 13.198 C 22.143 13.201 22.143 13.204 22.143 13.207 C 22.143 13.21 22.143 13.213 22.143 13.215 C 22.143 13.218 22.143 13.221 22.143 13.224 C 22.143 13.227 22.143 13.23 22.143 13.233 C 22.143 13.236 22.143 13.239 22.143 13.242 C 22.143 13.245 22.143 13.248 22.143 13.25 C 22.143 13.253 22.143 13.256 22.143 13.259 C 22.143 13.262 22.143 13.265 22.143 13.268 C 22.143 13.271 22.143 13.274 22.143 13.277 C 22.143 13.28 22.143 13.283 22.143 13.285 C 22.143 13.288 22.143 13.291 22.143 13.294 C 22.143 13.297 22.143 13.3 22.143 13.303 C 22.143 13.306 22.143 13.309 22.143 13.312 C 22.143 13.315 22.143 13.318 22.143 13.321 C 22.143 13.324 22.143 13.327 22.143 13.329 C 22.143 13.332 22.143 13.335 22.143 13.338 C 22.143 13.341 22.143 13.344 22.143 13.347 C 22.143 13.35 22.143 13.353 22.143 13.356 C 22.143 13.359 22.143 13.362 22.143 13.365 C 22.143 13.368 22.143 13.371 22.143 13.374 C 22.143 13.377 22.143 13.38 22.143 13.382 C 22.143 13.385 22.143 13.388 22.143 13.391 C 22.143 13.394 22.143 13.397 22.143 13.4 C 22.143 13.403 22.143 13.406 22.143 13.409 C 22.143 13.412 22.143 13.415 22.143 13.418 C 22.143 13.421 22.143 13.424 22.143 13.427 C 22.143 13.43 22.143 13.433 22.143 13.436 C 22.143 13.439 22.143 13.442 22.143 13.445 C 22.143 13.448 22.143 13.451 22.143 13.454 C 22.143 13.456 22.143 13.459 22.143 13.462 C 22.143 13.465 22.143 13.468 22.143 13.471 C 22.143 13.474 22.143 13.477 22.143 13.48 C 22.143 13.483 22.143 13.486 22.143 13.489 C 22.143 13.492 22.143 13.495 22.143 13.498 C 22.143 13.501 22.143 13.504 22.143 13.507 C 22.143 13.51 22.143 13.513 22.143 13.516 C 22.143 13.519 22.143 13.522 22.143 13.525 C 22.143 13.528 22.143 13.531 22.143 13.534 C 22.143 13.537 22.143 13.54 22.143 13.543 C 22.143 13.546 22.143 13.549 22.143 13.552 C 22.143 13.555 22.143 13.558 22.143 13.561 C 22.143 13.564 22.143 13.567 22.143 13.57 C 22.143 13.573 22.143 13.576 22.143 13.579 C 22.143 13.582 22.143 13.585 22.143 13.588 C 22.143 13.591 22.143 13.594 22.143 13.597 C 22.143 13.6 22.143 13.603 22.143 13.606 C 22.143 13.609 22.143 13.612 22.143 13.615 C 22.143 13.618 22.143 13.621 22.143 13.624 C 22.143 13.627 22.143 13.63 22.143 13.633 C 22.143 13.636 22.143 13.639 22.143 13.642 C 22.143 13.645 22.143 13.648 22.143 13.651 C 22.143 13.654 22.143 13.657 22.143 13.66 C 22.143 13.663 22.143 13.666 22.143 13.669 C 22.143 13.672 22.143 13.675 22.143 13.678 C 22.143 13.681 22.143 13.684 22.143 13.687 C 22.143 13.69 22.143 13.693 22.143 13.696 C 22.143 13.699 22.143 13.702 22.143 13.705 C 22.143 13.708 22.143 13.711 22.143 13.714 C 22.143 13.717 22.143 13.72 22.143 13.724 C 22.143 13.727 22.143 13.73 22.143 13.733 C 22.143 13.736 22.143 13.739 22.143 13.742 C 22.143 13.745 22.143 13.748 22.143 13.751 C 22.143 13.754 22.143 13.757 22.143 13.76 C 22.143 13.763 22.143 13.766 22.143 13.769 C 22.143 13.772 22.143 13.775 22.143 13.778 C 22.143 13.781 22.143 13.784 22.143 13.787 C 22.143 13.79 22.143 13.793 22.143 13.796 C 22.143 13.799 22.143 13.802 22.143 13.806 C 22.143 13.809 22.143 13.812 22.143 13.815 C 22.143 13.818 22.143 13.821 22.143 13.824 C 22.143 13.827 22.143 13.83 22.143 13.833 C 22.143 13.836 22.143 13.839 22.143 13.842 C 22.143 13.845 22.143 13.848 22.143 13.851 C 22.143 13.854 22.143 13.857 22.143 13.86 C 22.143 13.864 22.143 13.867 22.143 13.87 C 22.143 13.873 22.143 13.876 22.143 13.879 C 22.143 13.882 22.143 13.885 22.143 13.888 C 22.143 13.891 22.143 13.894 22.143 13.897 C 22.143 13.9 22.143 13.903 22.143 13.906 C 22.143 13.909 22.143 13.913 22.143 13.916 C 22.143 13.919 22.143 13.922 22.143 13.925 C 22.143 13.928 22.143 13.931 22.143 13.934 C 22.143 13.937 22.143 13.94 22.143 13.943 C 22.143 13.946 22.143 13.949 22.143 13.952 C 22.143 13.955 22.143 13.959 22.143 13.962 C 22.143 13.965 22.143 13.968 22.143 13.971 C 22.143 13.974 22.143 13.977 22.143 13.98 C 22.143 13.983 22.143 13.986 22.143 13.989 C 22.143 13.992 22.143 13.995 22.143 13.999 C 22.143 14.002 22.143 14.005 22.143 14.008 C 22.143 14.011 22.143 14.014 22.143 14.017 C 22.143 14.02 22.143 14.023 22.143 14.026 C 22.143 14.029 22.143 14.032 22.143 14.036 C 22.143 14.039 22.143 14.042 22.143 14.045 C 22.143 14.048 22.143 14.051 22.143 14.054 C 22.143 14.057 22.143 14.06 22.143 14.063 C 22.143 14.066 22.143 14.07 22.143 14.073 C 22.143 14.076 22.143 14.079 22.143 14.082 C 22.143 14.085 22.143 14.088 22.143 14.091 C 22.143 14.094 22.143 14.097 22.143 14.1 C 22.143 14.104 22.143 14.107 22.143 14.11 C 22.143 14.113 22.143 14.116 22.143 14.119 C 22.143 14.122 22.143 14.125 22.143 14.128 C 22.143 14.131 22.143 14.135 22.143 14.138 C 22.143 14.141 22.143 14.144 22.143 14.147 C 22.143 14.15 22.143 14.153 22.143 14.156 C 22.143 14.159 22.143 14.162 22.143 14.166 C 22.143 14.169 22.143 14.172 22.143 14.175 C 22.143 14.178 22.143 14.181 22.143 14.184 C 22.143 14.187 22.143 14.19 22.143 14.194 C 22.143 14.197 22.143 14.2 22.143 14.203 C 22.143 14.206 22.143 14.209 22.143 14.212 C 22.143 14.215 22.143 14.218 22.143 14.222 C 22.143 14.225 22.143 14.228 22.143 14.231 C 22.143 14.234 22.143 14.237 22.143 14.24 C 22.143 14.243 22.143 14.247 22.143 14.25 C 22.143 14.253 22.143 14.256 22.143 14.259 C 22.143 14.262 22.143 14.265 22.143 14.268 C 22.143 14.271 22.143 14.275 22.143 14.278 C 22.143 14.281 22.143 14.284 22.143 14.287 C 22.143 14.29 22.143 14.293 22.143 14.296 C 22.143 14.3 22.143 14.303 22.143 14.306 C 22.143 14.309 22.143 14.312 22.143 14.315 C 22.143 14.318 22.143 14.321 22.143 14.325 C 22.143 14.328 22.143 14.331 22.143 14.334 C 22.143 14.337 22.143 14.34 22.143 14.343 C 22.143 14.346 22.143 14.35 22.143 14.353 C 22.143 14.356 22.143 14.359 22.143 14.362 C 22.143 14.365 22.143 14.368 22.143 14.372 C 22.143 14.375 22.143 14.378 22.143 14.381 C 22.143 14.384 22.143 14.387 22.143 14.39 C 22.143 14.393 22.143 14.397 22.143 14.4 C 22.143 14.403 22.143 14.406 22.143 14.409 C 22.143 14.412 22.143 14.415 22.143 14.419 C 22.143 14.422 22.143 14.425 22.143 14.428 C 22.143 14.431 22.143 14.434 22.143 14.437 C 22.143 14.441 22.143 14.444 22.143 14.447 C 22.143 14.45 22.143 14.453 22.143 14.456 C 22.143 14.459 22.143 14.463 22.143 14.466 C 22.143 14.469 22.143 14.472 22.143 14.475 C 22.143 14.478 22.143 14.481 22.143 14.485 C 22.143 14.488 22.143 14.491 22.143 14.494 C 22.143 14.497 22.143 14.5 22.143 14.503 C 22.143 14.507 22.143 14.51 22.143 14.513 C 22.143 14.516 22.143 14.519 22.143 14.522 C 22.143 14.525 22.143 14.529 22.143 14.532 C 22.143 14.535 22.143 14.538 22.143 14.541 C 22.143 14.544 22.143 14.547 22.143 14.551 C 22.143 14.554 22.143 14.557 22.143 14.56 C 22.143 14.563 22.143 14.566 22.143 14.57 C 22.143 14.573 22.143 14.576 22.143 14.579 C 22.143 14.582 22.143 14.585 22.143 14.588 C 22.143 14.592 22.143 14.595 22.143 14.598 C 22.143 14.601 22.143 14.604 22.143 14.607 C 22.143 14.611 22.143 14.614 22.143 14.617 C 22.143 14.62 22.143 14.623 22.143 14.626 C 22.143 14.63 22.143 14.633 22.143 14.636 C 22.143 14.639 22.143 14.642 22.143 14.645 C 22.143 14.648 22.143 14.652 22.143 14.655 C 22.143 14.658 22.143 14.661 22.143 14.664 C 22.143 14.667 22.143 14.671 22.143 14.674 C 22.143 14.677 22.143 14.68 22.143 14.683 C 22.143 14.686 22.143 14.69 22.143 14.693 C 22.143 14.696 22.143 14.699 22.143 14.702 C 22.143 14.705 22.143 14.709 22.143 14.712 C 22.143 14.715 22.143 14.718 22.143 14.721 C 22.143 14.724 22.143 14.728 22.143 14.731 C 22.143 14.734 22.143 14.737 22.143 14.74 C 22.143 14.743 22.143 14.747 22.143 14.75 C 22.143 14.753 22.143 14.756 22.143 14.759 C 22.143 14.762 22.143 14.766 22.143 14.769 C 22.143 14.772 22.143 14.775 22.143 14.778 C 22.143 14.781 22.143 14.785 22.143 14.788 C 22.143 14.791 22.143 14.794 22.143 14.797 C 22.143 14.8 22.143 14.804 22.143 14.807 C 22.143 14.81 22.143 14.813 22.143 14.816 C 22.143 14.82 22.143 14.823 22.143 14.826 C 22.143 14.829 22.143 14.832 22.143 14.835 C 22.143 14.839 22.143 14.842 22.143 14.845 C 22.143 14.848 22.143 14.851 22.143 14.854 C 22.143 14.858 22.143 14.861 22.143 14.864 C 22.143 14.867 22.143 14.87 22.143 14.873 C 22.143 14.877 22.143 14.88 22.143 14.883 C 22.143 14.886 22.143 14.889 22.143 14.893 C 22.143 14.896 22.143 14.899 22.143 14.902 C 22.143 14.905 22.143 14.908 22.143 14.912 C 22.143 14.915 22.143 14.918 22.143 14.921 C 22.143 14.924 22.143 14.928 22.143 14.931 C 22.143 14.934 22.143 14.937 22.143 14.94 C 22.143 14.943 22.143 14.947 22.143 14.95 C 22.143 14.953 22.143 14.956 22.143 14.959 C 22.143 14.962 22.143 14.966 22.143 14.969 C 22.143 14.972 22.143 14.975 22.143 14.978 C 22.143 14.982 22.143 14.985 22.143 14.988 C 22.143 14.991 22.143 14.994 22.143 14.997 C 22.143 15.001 22.143 15.004 22.143 15.007 C 22.143 15.01 22.143 15.013 22.143 15.017 C 22.143 15.02 22.143 15.023 22.143 15.026 C 22.143 15.029 22.143 15.032 22.143 15.036 C 22.143 15.039 22.143 15.042 22.143 15.045 C 22.143 15.048 22.143 15.052 22.143 15.055 C 22.143 15.058 22.143 15.061 22.143 15.064 C 22.143 15.068 22.143 15.071 22.143 15.074 C 22.143 15.077 22.143 15.08 22.143 15.083 C 22.143 15.087 22.143 15.09 22.143 15.093 C 22.143 15.096 22.143 15.099 22.143 15.103 C 22.143 15.106 22.143 15.109 22.143 15.112 C 22.143 15.115 22.143 15.118 22.143 15.122 C 22.143 15.125 22.143 15.128 22.143 15.131 C 22.143 15.134 22.143 15.138 22.143 15.141 C 22.143 15.144 22.143 15.147 22.143 15.15 C 22.143 15.154 22.143 15.157 22.143 15.16 C 22.143 15.163 22.143 15.166 22.143 15.169 C 22.143 15.173 22.143 15.176 22.143 15.179 C 22.143 15.182 22.143 15.185 22.143 15.189 C 22.143 15.192 22.143 15.195 22.143 15.198 C 22.143 15.201 22.143 15.205 22.143 15.208 C 22.143 15.211 22.143 15.214 22.143 15.217 C 22.143 15.22 22.143 15.224 22.143 15.227 C 22.143 15.23 22.143 15.233 22.143 15.236 C 22.143 15.24 22.143 15.243 22.143 15.246 C 22.143 15.249 22.143 15.252 22.143 15.256 C 22.143 15.259 22.143 15.262 22.143 15.265 C 22.143 15.268 22.143 15.272 22.143 15.275 C 22.143 15.278 22.143 15.281 22.143 15.284 C 22.143 15.287 22.143 15.291 22.143 15.294 C 22.143 15.297 22.143 15.3 22.143 15.303 C 22.143 15.307 22.143 15.31 22.143 15.313 C 22.143 15.316 22.143 15.319 22.143 15.323 C 22.143 15.326 22.143 15.329 22.143 15.332 C 22.143 15.335 22.143 15.338 22.143 15.342 C 22.143 15.345 22.143 15.348 22.143 15.351 C 22.143 15.354 22.143 15.358 22.143 15.361 C 22.143 15.364 22.143 15.367 22.143 15.37 C 22.143 15.374 22.143 15.377 22.143 15.38 C 22.143 15.383 22.143 15.386 22.143 15.39 C 22.143 15.393 22.143 15.396 22.143 15.399 C 22.143 15.402 22.143 15.405 22.143 15.409 C 22.143 15.412 22.143 15.415 22.143 15.418 C 22.143 15.421 22.143 15.425 22.143 15.428 C 22.143 15.431 22.143 15.434 22.143 15.437 C 22.143 15.441 22.143 15.444 22.143 15.447 C 22.143 15.45 22.143 15.453 22.143 15.456 C 22.143 15.46 22.143 15.463 22.143 15.466 C 22.143 15.469 22.143 15.472 22.143 15.476 C 22.143 15.479 22.143 15.482 22.143 15.485 C 22.143 15.488 22.143 15.492 22.143 15.495 C 22.143 15.498 22.143 15.501 22.143 15.504 C 22.143 15.507 22.143 15.511 22.143 15.514 C 22.143 15.517 22.143 15.52 22.143 15.523 C 22.143 15.527 22.143 15.53 22.143 15.533 C 22.143 15.536 22.143 15.539 22.143 15.543 C 22.143 15.546 22.143 15.549 22.143 15.552 C 22.143 15.555 22.143 15.558 22.143 15.562 C 22.143 15.565 22.143 15.568 22.143 15.571 C 22.143 15.574 22.143 15.578 22.143 15.581 C 22.143 15.584 22.143 15.587 22.143 15.59 C 22.143 15.594 22.143 15.597 22.143 15.6 C 22.143 15.603 22.143 15.606 22.143 15.609 C 22.143 15.613 22.143 15.616 22.143 15.619 C 22.143 15.622 22.143 15.625 22.143 15.629 C 22.143 15.632 22.143 15.635 22.143 15.638 C 22.143 15.641 22.143 15.644 22.143 15.648 C 22.143 15.651 22.143 15.654 22.143 15.657 C 22.143 15.66 22.143 15.664 22.143 15.667 C 22.143 15.67 22.143 15.673 22.143 15.676 C 22.143 15.68 22.143 15.683 22.143 15.686 C 22.143 15.689 22.143 15.692 22.143 15.695 C 22.143 15.699 22.143 15.702 22.143 15.705 C 22.143 15.708 22.143 15.711 22.143 15.715 C 22.143 15.718 22.143 15.721 22.143 15.724 C 22.143 15.727 22.143 15.73 22.143 15.734 C 22.143 15.737 22.143 15.74 22.143 15.743 C 22.143 15.746 22.143 15.749 22.143 15.753 C 22.143 15.756 22.143 15.759 22.143 15.762 C 22.143 15.765 22.143 15.769 22.143 15.772 C 22.143 15.775 22.143 15.778 22.143 15.781 C 22.143 15.784 22.143 15.788 22.143 15.791 C 22.143 15.794 22.143 15.797 22.143 15.8 C 22.143 15.804 22.143 15.807 22.143 15.81 C 22.143 15.813 22.143 15.816 22.143 15.819 C 22.143 15.823 22.143 15.826 22.143 15.829 C 22.143 15.832 22.143 15.835 22.143 15.838 C 22.143 15.842 22.143 15.845 22.143 15.848 C 22.143 15.851 22.143 15.854 22.143 15.858 C 22.143 15.861 22.143 15.864 22.143 15.867 C 22.143 15.87 22.143 15.873 22.143 15.877 C 22.143 15.88 22.143 15.883 22.143 15.886 C 22.143 15.889 22.143 15.892 22.143 15.896 C 22.143 15.899 22.143 15.902 22.143 15.905 C 22.143 15.908 22.143 15.911 22.143 15.915 C 22.143 15.918 22.143 15.921 22.143 15.924 C 22.143 15.927 22.143 15.93 22.143 15.934 C 22.143 15.937 22.143 15.94 22.143 15.943 C 22.143 15.946 22.143 15.949 22.143 15.953 C 22.143 15.956 22.143 15.959 22.143 15.962 C 22.143 15.965 22.143 15.968 22.143 15.972 C 22.143 15.975 22.143 15.978 22.143 15.981 C 22.143 15.984 22.143 15.987 22.143 15.991 C 22.143 15.994 22.143 15.997 22.143 16 L 23.143 16 L 24.143 16 C 24.143 15.997 24.143 15.994 24.143 15.991 C 24.143 15.987 24.143 15.984 24.143 15.981 C 24.143 15.978 24.143 15.975 24.143 15.972 C 24.143 15.968 24.143 15.965 24.143 15.962 C 24.143 15.959 24.143 15.956 24.143 15.953 C 24.143 15.949 24.143 15.946 24.143 15.943 C 24.143 15.94 24.143 15.937 24.143 15.934 C 24.143 15.93 24.143 15.927 24.143 15.924 C 24.143 15.921 24.143 15.918 24.143 15.915 C 24.143 15.911 24.143 15.908 24.143 15.905 C 24.143 15.902 24.143 15.899 24.143 15.896 C 24.143 15.892 24.143 15.889 24.143 15.886 C 24.143 15.883 24.143 15.88 24.143 15.877 C 24.143 15.873 24.143 15.87 24.143 15.867 C 24.143 15.864 24.143 15.861 24.143 15.858 C 24.143 15.854 24.143 15.851 24.143 15.848 C 24.143 15.845 24.143 15.842 24.143 15.838 C 24.143 15.835 24.143 15.832 24.143 15.829 C 24.143 15.826 24.143 15.823 24.143 15.819 C 24.143 15.816 24.143 15.813 24.143 15.81 C 24.143 15.807 24.143 15.804 24.143 15.8 C 24.143 15.797 24.143 15.794 24.143 15.791 C 24.143 15.788 24.143 15.784 24.143 15.781 C 24.143 15.778 24.143 15.775 24.143 15.772 C 24.143 15.769 24.143 15.765 24.143 15.762 C 24.143 15.759 24.143 15.756 24.143 15.753 C 24.143 15.749 24.143 15.746 24.143 15.743 C 24.143 15.74 24.143 15.737 24.143 15.734 C 24.143 15.73 24.143 15.727 24.143 15.724 C 24.143 15.721 24.143 15.718 24.143 15.715 C 24.143 15.711 24.143 15.708 24.143 15.705 C 24.143 15.702 24.143 15.699 24.143 15.695 C 24.143 15.692 24.143 15.689 24.143 15.686 C 24.143 15.683 24.143 15.68 24.143 15.676 C 24.143 15.673 24.143 15.67 24.143 15.667 C 24.143 15.664 24.143 15.66 24.143 15.657 C 24.143 15.654 24.143 15.651 24.143 15.648 C 24.143 15.644 24.143 15.641 24.143 15.638 C 24.143 15.635 24.143 15.632 24.143 15.629 C 24.143 15.625 24.143 15.622 24.143 15.619 C 24.143 15.616 24.143 15.613 24.143 15.609 C 24.143 15.606 24.143 15.603 24.143 15.6 C 24.143 15.597 24.143 15.594 24.143 15.59 C 24.143 15.587 24.143 15.584 24.143 15.581 C 24.143 15.578 24.143 15.574 24.143 15.571 C 24.143 15.568 24.143 15.565 24.143 15.562 C 24.143 15.558 24.143 15.555 24.143 15.552 C 24.143 15.549 24.143 15.546 24.143 15.543 C 24.143 15.539 24.143 15.536 24.143 15.533 C 24.143 15.53 24.143 15.527 24.143 15.523 C 24.143 15.52 24.143 15.517 24.143 15.514 C 24.143 15.511 24.143 15.507 24.143 15.504 C 24.143 15.501 24.143 15.498 24.143 15.495 C 24.143 15.492 24.143 15.488 24.143 15.485 C 24.143 15.482 24.143 15.479 24.143 15.476 C 24.143 15.472 24.143 15.469 24.143 15.466 C 24.143 15.463 24.143 15.46 24.143 15.456 C 24.143 15.453 24.143 15.45 24.143 15.447 C 24.143 15.444 24.143 15.441 24.143 15.437 C 24.143 15.434 24.143 15.431 24.143 15.428 C 24.143 15.425 24.143 15.421 24.143 15.418 C 24.143 15.415 24.143 15.412 24.143 15.409 C 24.143 15.405 24.143 15.402 24.143 15.399 C 24.143 15.396 24.143 15.393 24.143 15.39 C 24.143 15.386 24.143 15.383 24.143 15.38 C 24.143 15.377 24.143 15.374 24.143 15.37 C 24.143 15.367 24.143 15.364 24.143 15.361 C 24.143 15.358 24.143 15.354 24.143 15.351 C 24.143 15.348 24.143 15.345 24.143 15.342 C 24.143 15.338 24.143 15.335 24.143 15.332 C 24.143 15.329 24.143 15.326 24.143 15.323 C 24.143 15.319 24.143 15.316 24.143 15.313 C 24.143 15.31 24.143 15.307 24.143 15.303 C 24.143 15.3 24.143 15.297 24.143 15.294 C 24.143 15.291 24.143 15.287 24.143 15.284 C 24.143 15.281 24.143 15.278 24.143 15.275 C 24.143 15.272 24.143 15.268 24.143 15.265 C 24.143 15.262 24.143 15.259 24.143 15.256 C 24.143 15.252 24.143 15.249 24.143 15.246 C 24.143 15.243 24.143 15.24 24.143 15.236 C 24.143 15.233 24.143 15.23 24.143 15.227 C 24.143 15.224 24.143 15.22 24.143 15.217 C 24.143 15.214 24.143 15.211 24.143 15.208 C 24.143 15.205 24.143 15.201 24.143 15.198 C 24.143 15.195 24.143 15.192 24.143 15.189 C 24.143 15.185 24.143 15.182 24.143 15.179 C 24.143 15.176 24.143 15.173 24.143 15.169 C 24.143 15.166 24.143 15.163 24.143 15.16 C 24.143 15.157 24.143 15.154 24.143 15.15 C 24.143 15.147 24.143 15.144 24.143 15.141 C 24.143 15.138 24.143 15.134 24.143 15.131 C 24.143 15.128 24.143 15.125 24.143 15.122 C 24.143 15.118 24.143 15.115 24.143 15.112 C 24.143 15.109 24.143 15.106 24.143 15.103 C 24.143 15.099 24.143 15.096 24.143 15.093 C 24.143 15.09 24.143 15.087 24.143 15.083 C 24.143 15.08 24.143 15.077 24.143 15.074 C 24.143 15.071 24.143 15.068 24.143 15.064 C 24.143 15.061 24.143 15.058 24.143 15.055 C 24.143 15.052 24.143 15.048 24.143 15.045 C 24.143 15.042 24.143 15.039 24.143 15.036 C 24.143 15.032 24.143 15.029 24.143 15.026 C 24.143 15.023 24.143 15.02 24.143 15.017 C 24.143 15.013 24.143 15.01 24.143 15.007 C 24.143 15.004 24.143 15.001 24.143 14.997 C 24.143 14.994 24.143 14.991 24.143 14.988 C 24.143 14.985 24.143 14.982 24.143 14.978 C 24.143 14.975 24.143 14.972 24.143 14.969 C 24.143 14.966 24.143 14.962 24.143 14.959 C 24.143 14.956 24.143 14.953 24.143 14.95 C 24.143 14.947 24.143 14.943 24.143 14.94 C 24.143 14.937 24.143 14.934 24.143 14.931 C 24.143 14.928 24.143 14.924 24.143 14.921 C 24.143 14.918 24.143 14.915 24.143 14.912 C 24.143 14.908 24.143 14.905 24.143 14.902 C 24.143 14.899 24.143 14.896 24.143 14.893 C 24.143 14.889 24.143 14.886 24.143 14.883 C 24.143 14.88 24.143 14.877 24.143 14.873 C 24.143 14.87 24.143 14.867 24.143 14.864 C 24.143 14.861 24.143 14.858 24.143 14.854 C 24.143 14.851 24.143 14.848 24.143 14.845 C 24.143 14.842 24.143 14.839 24.143 14.835 C 24.143 14.832 24.143 14.829 24.143 14.826 C 24.143 14.823 24.143 14.82 24.143 14.816 C 24.143 14.813 24.143 14.81 24.143 14.807 C 24.143 14.804 24.143 14.8 24.143 14.797 C 24.143 14.794 24.143 14.791 24.143 14.788 C 24.143 14.785 24.143 14.781 24.143 14.778 C 24.143 14.775 24.143 14.772 24.143 14.769 C 24.143 14.766 24.143 14.762 24.143 14.759 C 24.143 14.756 24.143 14.753 24.143 14.75 C 24.143 14.747 24.143 14.743 24.143 14.74 C 24.143 14.737 24.143 14.734 24.143 14.731 C 24.143 14.728 24.143 14.724 24.143 14.721 C 24.143 14.718 24.143 14.715 24.143 14.712 C 24.143 14.709 24.143 14.705 24.143 14.702 C 24.143 14.699 24.143 14.696 24.143 14.693 C 24.143 14.69 24.143 14.686 24.143 14.683 C 24.143 14.68 24.143 14.677 24.143 14.674 C 24.143 14.671 24.143 14.667 24.143 14.664 C 24.143 14.661 24.143 14.658 24.143 14.655 C 24.143 14.652 24.143 14.648 24.143 14.645 C 24.143 14.642 24.143 14.639 24.143 14.636 C 24.143 14.633 24.143 14.63 24.143 14.626 C 24.143 14.623 24.143 14.62 24.143 14.617 C 24.143 14.614 24.143 14.611 24.143 14.607 C 24.143 14.604 24.143 14.601 24.143 14.598 C 24.143 14.595 24.143 14.592 24.143 14.588 C 24.143 14.585 24.143 14.582 24.143 14.579 C 24.143 14.576 24.143 14.573 24.143 14.57 C 24.143 14.566 24.143 14.563 24.143 14.56 C 24.143 14.557 24.143 14.554 24.143 14.551 C 24.143 14.547 24.143 14.544 24.143 14.541 C 24.143 14.538 24.143 14.535 24.143 14.532 C 24.143 14.529 24.143 14.525 24.143 14.522 C 24.143 14.519 24.143 14.516 24.143 14.513 C 24.143 14.51 24.143 14.507 24.143 14.503 C 24.143 14.5 24.143 14.497 24.143 14.494 C 24.143 14.491 24.143 14.488 24.143 14.485 C 24.143 14.481 24.143 14.478 24.143 14.475 C 24.143 14.472 24.143 14.469 24.143 14.466 C 24.143 14.463 24.143 14.459 24.143 14.456 C 24.143 14.453 24.143 14.45 24.143 14.447 C 24.143 14.444 24.143 14.441 24.143 14.437 C 24.143 14.434 24.143 14.431 24.143 14.428 C 24.143 14.425 24.143 14.422 24.143 14.419 C 24.143 14.415 24.143 14.412 24.143 14.409 C 24.143 14.406 24.143 14.403 24.143 14.4 C 24.143 14.397 24.143 14.393 24.143 14.39 C 24.143 14.387 24.143 14.384 24.143 14.381 C 24.143 14.378 24.143 14.375 24.143 14.372 C 24.143 14.368 24.143 14.365 24.143 14.362 C 24.143 14.359 24.143 14.356 24.143 14.353 C 24.143 14.35 24.143 14.346 24.143 14.343 C 24.143 14.34 24.143 14.337 24.143 14.334 C 24.143 14.331 24.143 14.328 24.143 14.325 C 24.143 14.321 24.143 14.318 24.143 14.315 C 24.143 14.312 24.143 14.309 24.143 14.306 C 24.143 14.303 24.143 14.3 24.143 14.296 C 24.143 14.293 24.143 14.29 24.143 14.287 C 24.143 14.284 24.143 14.281 24.143 14.278 C 24.143 14.275 24.143 14.271 24.143 14.268 C 24.143 14.265 24.143 14.262 24.143 14.259 C 24.143 14.256 24.143 14.253 24.143 14.25 C 24.143 14.247 24.143 14.243 24.143 14.24 C 24.143 14.237 24.143 14.234 24.143 14.231 C 24.143 14.228 24.143 14.225 24.143 14.222 C 24.143 14.218 24.143 14.215 24.143 14.212 C 24.143 14.209 24.143 14.206 24.143 14.203 C 24.143 14.2 24.143 14.197 24.143 14.194 C 24.143 14.19 24.143 14.187 24.143 14.184 C 24.143 14.181 24.143 14.178 24.143 14.175 C 24.143 14.172 24.143 14.169 24.143 14.166 C 24.143 14.162 24.143 14.159 24.143 14.156 C 24.143 14.153 24.143 14.15 24.143 14.147 C 24.143 14.144 24.143 14.141 24.143 14.138 C 24.143 14.135 24.143 14.131 24.143 14.128 C 24.143 14.125 24.143 14.122 24.143 14.119 C 24.143 14.116 24.143 14.113 24.143 14.11 C 24.143 14.107 24.143 14.104 24.143 14.1 C 24.143 14.097 24.143 14.094 24.143 14.091 C 24.143 14.088 24.143 14.085 24.143 14.082 C 24.143 14.079 24.143 14.076 24.143 14.073 C 24.143 14.07 24.143 14.066 24.143 14.063 C 24.143 14.06 24.143 14.057 24.143 14.054 C 24.143 14.051 24.143 14.048 24.143 14.045 C 24.143 14.042 24.143 14.039 24.143 14.036 C 24.143 14.032 24.143 14.029 24.143 14.026 C 24.143 14.023 24.143 14.02 24.143 14.017 C 24.143 14.014 24.143 14.011 24.143 14.008 C 24.143 14.005 24.143 14.002 24.143 13.999 C 24.143 13.995 24.143 13.992 24.143 13.989 C 24.143 13.986 24.143 13.983 24.143 13.98 C 24.143 13.977 24.143 13.974 24.143 13.971 C 24.143 13.968 24.143 13.965 24.143 13.962 C 24.143 13.959 24.143 13.955 24.143 13.952 C 24.143 13.949 24.143 13.946 24.143 13.943 C 24.143 13.94 24.143 13.937 24.143 13.934 C 24.143 13.931 24.143 13.928 24.143 13.925 C 24.143 13.922 24.143 13.919 24.143 13.916 C 24.143 13.913 24.143 13.909 24.143 13.906 C 24.143 13.903 24.143 13.9 24.143 13.897 C 24.143 13.894 24.143 13.891 24.143 13.888 C 24.143 13.885 24.143 13.882 24.143 13.879 C 24.143 13.876 24.143 13.873 24.143 13.87 C 24.143 13.867 24.143 13.864 24.143 13.86 C 24.143 13.857 24.143 13.854 24.143 13.851 C 24.143 13.848 24.143 13.845 24.143 13.842 C 24.143 13.839 24.143 13.836 24.143 13.833 C 24.143 13.83 24.143 13.827 24.143 13.824 C 24.143 13.821 24.143 13.818 24.143 13.815 C 24.143 13.812 24.143 13.809 24.143 13.806 C 24.143 13.802 24.143 13.799 24.143 13.796 C 24.143 13.793 24.143 13.79 24.143 13.787 C 24.143 13.784 24.143 13.781 24.143 13.778 C 24.143 13.775 24.143 13.772 24.143 13.769 C 24.143 13.766 24.143 13.763 24.143 13.76 C 24.143 13.757 24.143 13.754 24.143 13.751 C 24.143 13.748 24.143 13.745 24.143 13.742 C 24.143 13.739 24.143 13.736 24.143 13.733 C 24.143 13.73 24.143 13.727 24.143 13.724 C 24.143 13.72 24.143 13.717 24.143 13.714 C 24.143 13.711 24.143 13.708 24.143 13.705 C 24.143 13.702 24.143 13.699 24.143 13.696 C 24.143 13.693 24.143 13.69 24.143 13.687 C 24.143 13.684 24.143 13.681 24.143 13.678 C 24.143 13.675 24.143 13.672 24.143 13.669 C 24.143 13.666 24.143 13.663 24.143 13.66 C 24.143 13.657 24.143 13.654 24.143 13.651 C 24.143 13.648 24.143 13.645 24.143 13.642 C 24.143 13.639 24.143 13.636 24.143 13.633 C 24.143 13.63 24.143 13.627 24.143 13.624 C 24.143 13.621 24.143 13.618 24.143 13.615 C 24.143 13.612 24.143 13.609 24.143 13.606 C 24.143 13.603 24.143 13.6 24.143 13.597 C 24.143 13.594 24.143 13.591 24.143 13.588 C 24.143 13.585 24.143 13.582 24.143 13.579 C 24.143 13.576 24.143 13.573 24.143 13.57 C 24.143 13.567 24.143 13.564 24.143 13.561 C 24.143 13.558 24.143 13.555 24.143 13.552 C 24.143 13.549 24.143 13.546 24.143 13.543 C 24.143 13.54 24.143 13.537 24.143 13.534 C 24.143 13.531 24.143 13.528 24.143 13.525 C 24.143 13.522 24.143 13.519 24.143 13.516 C 24.143 13.513 24.143 13.51 24.143 13.507 C 24.143 13.504 24.143 13.501 24.143 13.498 C 24.143 13.495 24.143 13.492 24.143 13.489 C 24.143 13.486 24.143 13.483 24.143 13.48 C 24.143 13.477 24.143 13.474 24.143 13.471 C 24.143 13.468 24.143 13.465 24.143 13.462 C 24.143 13.459 24.143 13.456 24.143 13.454 C 24.143 13.451 24.143 13.448 24.143 13.445 C 24.143 13.442 24.143 13.439 24.143 13.436 C 24.143 13.433 24.143 13.43 24.143 13.427 C 24.143 13.424 24.143 13.421 24.143 13.418 C 24.143 13.415 24.143 13.412 24.143 13.409 C 24.143 13.406 24.143 13.403 24.143 13.4 C 24.143 13.397 24.143 13.394 24.143 13.391 C 24.143 13.388 24.143 13.385 24.143 13.382 C 24.143 13.38 24.143 13.377 24.143 13.374 C 24.143 13.371 24.143 13.368 24.143 13.365 C 24.143 13.362 24.143 13.359 24.143 13.356 C 24.143 13.353 24.143 13.35 24.143 13.347 C 24.143 13.344 24.143 13.341 24.143 13.338 C 24.143 13.335 24.143 13.332 24.143 13.329 C 24.143 13.327 24.143 13.324 24.143 13.321 C 24.143 13.318 24.143 13.315 24.143 13.312 C 24.143 13.309 24.143 13.306 24.143 13.303 C 24.143 13.3 24.143 13.297 24.143 13.294 C 24.143 13.291 24.143 13.288 24.143 13.285 C 24.143 13.283 24.143 13.28 24.143 13.277 C 24.143 13.274 24.143 13.271 24.143 13.268 C 24.143 13.265 24.143 13.262 24.143 13.259 C 24.143 13.256 24.143 13.253 24.143 13.25 C 24.143 13.248 24.143 13.245 24.143 13.242 C 24.143 13.239 24.143 13.236 24.143 13.233 C 24.143 13.23 24.143 13.227 24.143 13.224 C 24.143 13.221 24.143 13.218 24.143 13.215 C 24.143 13.213 24.143 13.21 24.143 13.207 C 24.143 13.204 24.143 13.201 24.143 13.198 C 24.143 13.195 24.143 13.192 24.143 13.189 C 24.143 13.186 24.143 13.184 24.143 13.181 C 24.143 13.178 24.143 13.175 24.143 13.172 C 24.143 13.169 24.143 13.166 24.143 13.163 C 24.143 13.16 24.143 13.158 24.143 13.155 C 24.143 13.152 24.143 13.149 24.143 13.146 C 24.143 13.143 24.143 13.14 24.143 13.137 C 24.143 13.134 24.143 13.132 24.143 13.129 C 24.143 13.126 24.143 13.123 24.143 13.12 C 24.143 13.117 24.143 13.114 24.143 13.111 C 24.143 13.109 24.143 13.106 24.143 13.103 C 24.143 13.1 24.143 13.097 24.143 13.094 C 24.143 13.091 24.143 13.088 24.143 13.086 C 24.143 13.083 24.143 13.08 24.143 13.077 C 24.143 13.074 24.143 13.071 24.143 13.068 C 24.143 13.065 24.143 13.063 24.143 13.06 C 24.143 13.057 24.143 13.054 24.143 13.051 C 24.143 13.048 24.143 13.045 24.143 13.043 C 24.143 13.04 24.143 13.037 24.143 13.034 C 24.143 13.031 24.143 13.028 24.143 13.025 C 24.143 13.023 24.143 13.02 24.143 13.017 C 24.143 13.014 24.143 13.011 24.143 13.008 C 24.143 13.006 24.143 13.003 24.143 13 C 24.143 12.997 24.143 12.994 24.143 12.991 C 24.143 12.989 24.143 12.986 24.143 12.983 C 24.143 12.98 24.143 12.977 24.143 12.974 C 24.143 12.972 24.143 12.969 24.143 12.966 C 24.143 12.963 24.143 12.96 24.143 12.957 C 24.143 12.955 24.143 12.952 24.143 12.949 C 24.143 12.946 24.143 12.943 24.143 12.94 C 24.143 12.938 24.143 12.935 24.143 12.932 C 24.143 12.929 24.143 12.926 24.143 12.924 C 24.143 12.921 24.143 12.918 24.143 12.915 C 24.143 12.912 24.143 12.909 24.143 12.907 C 24.143 12.904 24.143 12.901 24.143 12.898 C 24.143 12.895 24.143 12.893 24.143 12.89 C 24.143 12.887 24.143 12.884 24.143 12.881 C 24.143 12.879 24.143 12.876 24.143 12.873 C 24.143 12.87 24.143 12.867 24.143 12.865 C 24.143 12.862 24.143 12.859 24.143 12.856 C 24.143 12.853 24.143 12.851 24.143 12.848 C 24.143 12.845 24.143 12.842 24.143 12.839 C 24.143 12.837 24.143 12.834 24.143 12.831 C 24.143 12.828 24.143 12.826 24.143 12.823 C 24.143 12.82 24.143 12.817 24.143 12.814 C 24.143 12.812 24.143 12.809 24.143 12.806 C 24.143 12.803 24.143 12.801 24.143 12.798 C 24.143 12.795 24.143 12.792 24.143 12.789 C 24.143 12.787 24.143 12.784 24.143 12.781 C 24.143 12.778 24.143 12.776 24.143 12.773 C 24.143 12.77 24.143 12.767 24.143 12.765 C 24.143 12.762 24.143 12.759 24.143 12.756 C 24.143 12.753 24.143 12.751 24.143 12.748 C 24.143 12.745 24.143 12.742 24.143 12.74 C 24.143 12.737 24.143 12.734 24.143 12.731 C 24.143 12.729 24.143 12.726 24.143 12.723 C 24.143 12.72 24.143 12.718 24.143 12.715 C 24.143 12.712 24.143 12.71 24.143 12.707 C 24.143 12.704 24.143 12.701 24.143 12.699 C 24.143 12.696 24.143 12.693 24.143 12.69 C 24.143 12.688 24.143 12.685 24.143 12.682 C 24.143 12.679 24.143 12.677 24.143 12.674 C 24.143 12.671 24.143 12.669 24.143 12.666 C 24.143 12.663 24.143 12.66 24.143 12.658 C 24.143 12.655 24.143 12.652 24.143 12.649 C 24.143 12.647 24.143 12.644 24.143 12.641 C 24.143 12.639 24.143 12.636 24.143 12.633 C 24.143 12.63 24.143 12.628 24.143 12.625 C 24.143 12.622 24.143 12.62 24.143 12.617 C 24.143 12.614 24.143 12.612 24.143 12.609 C 24.143 12.606 24.143 12.603 24.143 12.601 C 24.143 12.598 24.143 12.595 24.143 12.593 C 24.143 12.59 24.143 12.587 24.143 12.585 C 24.143 12.582 24.143 12.579 24.143 12.577 C 24.143 12.574 24.143 12.571 24.143 12.568 C 24.143 12.566 24.143 12.563 24.143 12.56 C 24.143 12.558 24.143 12.555 24.143 12.552 C 24.143 12.55 24.143 12.547 24.143 12.544 C 24.143 12.542 24.143 12.539 24.143 12.536 C 24.143 12.534 24.143 12.531 24.143 12.528 C 24.143 12.526 24.143 12.523 24.143 12.52 C 24.143 12.518 24.143 12.515 24.143 12.512 C 24.143 12.51 24.143 12.507 24.143 12.504 C 24.143 12.502 24.143 12.499 24.143 12.496 C 24.143 12.494 24.143 12.491 24.143 12.488 C 24.143 12.486 24.143 12.483 24.143 12.48 C 24.143 12.478 24.143 12.475 24.143 12.473 C 24.143 12.47 24.143 12.467 24.143 12.465 C 24.143 12.462 24.143 12.459 24.143 12.457 C 24.143 12.454 24.143 12.451 24.143 12.449 C 24.143 12.446 24.143 12.443 24.143 12.441 C 24.143 12.438 24.143 12.436 24.143 12.433 C 24.143 12.43 24.143 12.428 24.143 12.425 C 24.143 12.422 24.143 12.42 24.143 12.417 C 24.143 12.415 24.143 12.412 24.143 12.409 C 24.143 12.407 24.143 12.404 24.143 12.402 C 24.143 12.399 24.143 12.396 24.143 12.394 C 24.143 12.391 24.143 12.388 24.143 12.386 C 24.143 12.383 24.143 12.381 24.143 12.378 C 24.143 12.375 24.143 12.373 24.143 12.37 C 24.143 12.368 24.143 12.365 24.143 12.362 C 24.143 12.36 24.143 12.357 24.143 12.355 C 24.143 12.352 24.143 12.349 24.143 12.347 C 24.143 12.344 24.143 12.342 24.143 12.339 C 24.143 12.337 24.143 12.334 24.143 12.331 C 24.143 12.329 24.143 12.326 24.143 12.324 C 24.143 12.321 24.143 12.318 24.143 12.316 C 24.143 12.313 24.143 12.311 24.143 12.308 C 24.143 12.306 24.143 12.303 24.143 12.3 C 24.143 12.298 24.143 12.295 24.143 12.293 C 24.143 12.29 24.143 12.288 24.143 12.285 C 24.143 12.283 24.143 12.28 24.143 12.277 C 24.143 12.275 24.143 12.272 24.143 12.27 C 24.143 12.267 24.143 12.265 24.143 12.262 C 24.143 12.26 24.143 12.257 24.143 12.254 C 24.143 12.252 24.143 12.249 24.143 12.247 C 24.143 12.244 24.143 12.242 24.143 12.239 C 24.143 12.237 24.143 12.234 24.143 12.232 C 24.143 12.229 24.143 12.227 24.143 12.224 C 24.143 12.222 24.143 12.219 24.143 12.216 C 24.143 12.214 24.143 12.211 24.143 12.209 C 24.143 12.206 24.143 12.204 24.143 12.201 C 24.143 12.199 24.143 12.196 24.143 12.194 C 24.143 12.191 24.143 12.189 24.143 12.186 C 24.143 12.184 24.143 12.181 24.143 12.179 C 24.143 12.176 24.143 12.174 24.143 12.171 C 24.143 12.169 24.143 12.166 24.143 12.164 C 24.143 12.161 24.143 12.159 24.143 12.156 C 24.143 12.154 24.143 12.151 24.143 12.149 C 24.143 12.146 24.143 12.144 24.143 12.141 C 24.143 12.139 24.143 12.136 24.143 12.134 C 24.143 12.131 24.143 12.129 24.143 12.126 C 24.143 12.124 24.143 12.121 24.143 12.119 C 24.143 12.116 24.143 12.114 24.143 12.112 C 24.143 12.109 24.143 12.107 24.143 12.104 C 24.143 12.102 24.143 12.099 24.143 12.097 C 24.143 12.094 24.143 12.092 24.143 12.089 C 24.143 12.087 24.143 12.084 24.143 12.082 C 24.143 12.079 24.143 12.077 24.143 12.075 C 24.143 12.072 24.143 12.07 24.143 12.067 C 24.143 12.065 24.143 12.062 24.143 12.06 C 24.143 12.057 24.143 12.055 24.143 12.053 C 24.143 12.05 24.143 12.048 24.143 12.045 C 24.143 12.043 24.143 12.04 24.143 12.038 C 24.143 12.036 24.143 12.033 24.143 12.031 C 24.143 12.028 24.143 12.026 24.143 12.023 C 24.143 12.021 24.143 12.019 24.143 12.016 C 24.143 12.014 24.143 12.011 24.143 12.009 C 24.143 12.006 24.143 12.004 24.143 12.002 C 24.143 11.999 24.143 11.997 24.143 11.994 C 24.143 11.992 24.143 11.99 24.143 11.987 C 24.143 11.985 24.143 11.982 24.143 11.98 C 24.143 11.978 24.143 11.975 24.143 11.973 C 24.143 11.97 24.143 11.968 24.143 11.966 C 24.143 11.963 24.143 11.961 24.143 11.958 C 24.143 11.956 24.143 11.954 24.143 11.951 C 24.143 11.949 24.143 11.946 24.143 11.944 C 24.143 11.942 24.143 11.939 24.143 11.937 C 24.143 11.935 24.143 11.932 24.143 11.93 C 24.143 11.927 24.143 11.925 24.143 11.923 C 24.143 11.92 24.143 11.918 24.143 11.916 C 24.143 11.913 24.143 11.911 24.143 11.909 C 24.143 11.906 24.143 11.904 24.143 11.902 C 24.143 11.899 24.143 11.897 24.143 11.894 C 24.143 11.892 24.143 11.89 24.143 11.887 C 24.143 11.885 24.143 11.883 24.143 11.88 C 24.143 11.878 24.143 11.876 24.143 11.873 C 24.143 11.871 24.143 11.869 24.143 11.866 C 24.143 11.864 24.143 11.862 24.143 11.859 C 24.143 11.857 24.143 11.855 24.143 11.852 C 24.143 11.85 24.143 11.848 24.143 11.845 C 24.143 11.843 24.143 11.841 24.143 11.838 C 24.143 11.836 24.143 11.834 24.143 11.832 C 24.143 11.829 24.143 11.827 24.143 11.825 C 24.143 11.822 24.143 11.82 24.143 11.818 C 24.143 11.815 24.143 11.813 24.143 11.811 C 24.143 11.809 24.143 11.806 24.143 11.804 C 24.143 11.802 24.143 11.799 24.143 11.797 C 24.143 11.795 24.143 11.792 24.143 11.79 C 24.143 11.788 24.143 11.786 24.143 11.783 C 24.143 11.781 24.143 11.779 24.143 11.777 C 24.143 11.774 24.143 11.772 24.143 11.77 C 24.143 11.767 24.143 11.765 24.143 11.763 C 24.143 11.761 24.143 11.758 24.143 11.756 C 24.143 11.754 24.143 11.752 24.143 11.749 C 24.143 11.747 24.143 11.745 24.143 11.743 C 24.143 11.74 24.143 11.738 24.143 11.736 C 24.143 11.734 24.143 11.731 24.143 11.729 C 24.143 11.727 24.143 11.725 24.143 11.722 C 24.143 11.72 24.143 11.718 24.143 11.716 C 24.143 11.713 24.143 11.711 24.143 11.709 C 24.143 11.707 24.143 11.704 24.143 11.702 C 24.143 11.7 24.143 11.698 24.143 11.696 C 24.143 11.693 24.143 11.691 24.143 11.689 C 24.143 11.687 24.143 11.684 24.143 11.682 C 24.143 11.68 24.143 11.678 24.143 11.676 C 24.143 11.673 24.143 11.671 24.143 11.669 C 24.143 11.667 24.143 11.665 24.143 11.662 C 24.143 11.66 24.143 11.658 24.143 11.656 C 24.143 11.654 24.143 11.651 24.143 11.649 C 24.143 11.647 24.143 11.645 24.143 11.643 C 24.143 11.64 24.143 11.638 24.143 11.636 C 24.143 11.634 24.143 11.632 24.143 11.63 C 24.143 11.627 24.143 11.625 24.143 11.623 C 24.143 11.621 24.143 11.619 24.143 11.617 C 24.143 11.614 24.143 11.612 24.143 11.61 C 24.143 11.608 24.143 11.606 24.143 11.604 C 24.143 11.601 24.143 11.599 24.143 11.597 C 24.143 11.595 24.143 11.593 24.143 11.591 C 24.143 11.589 24.143 11.586 24.143 11.584 C 24.143 11.582 24.143 11.58 24.143 11.578 C 24.143 11.576 24.143 11.574 24.143 11.571 L 23.143 11.571 Z M 23.143 11.571 L 23.143 10.571 C 22.739 10.571 22.339 10.418 22.032 10.111 L 21.325 10.818 L 20.617 11.525 C 21.315 12.223 22.23 12.571 23.143 12.571 L 23.143 11.571 Z M 2 18 L 2 17 C 1.448 17 1 16.552 1 16 L 0 16 L -1 16 C -1 17.657 0.343 19 2 19 L 2 18 Z M 21.143 18 L 21.143 19 C 22.8 19 24.143 17.657 24.143 16 L 23.143 16 L 22.143 16 C 22.143 16.552 21.695 17 21.143 17 L 21.143 18 Z M 21.143 0 L 21.143 1 C 21.695 1 22.143 1.448 22.143 2 L 23.143 2 L 24.143 2 C 24.143 0.343 22.8 -1 21.143 -1 L 21.143 0 Z M 2 0 L 2 -1 C 0.343 -1 -1 0.343 -1 2 L 0 2 L 1 2 C 1 1.448 1.448 1 2 1 L 2 0 Z\" fill=\"currentColor\"></path>"
  },
  "pin": {
    "viewBox": "0 0 20 20",
    "w": 20,
    "h": 20,
    "body": "<g transform=\"translate(3.857 1)\"><path d=\"M 6.429 15.714 L 6.122 16.109 C 6.302 16.249 6.555 16.249 6.736 16.109 L 6.429 15.714 Z M 12.857 6.429 L 12.357 6.429 C 12.357 7.38 11.998 8.409 11.417 9.442 C 10.838 10.471 10.06 11.467 9.271 12.344 C 8.483 13.219 7.694 13.965 7.101 14.492 C 6.805 14.756 6.558 14.964 6.387 15.105 C 6.301 15.176 6.234 15.23 6.188 15.267 C 6.166 15.285 6.149 15.298 6.137 15.307 C 6.132 15.312 6.128 15.315 6.125 15.317 C 6.124 15.318 6.123 15.319 6.122 15.319 C 6.122 15.319 6.122 15.32 6.122 15.32 C 6.122 15.32 6.122 15.32 6.122 15.32 C 6.122 15.32 6.122 15.32 6.429 15.714 C 6.736 16.109 6.736 16.109 6.736 16.109 C 6.736 16.109 6.736 16.109 6.736 16.108 C 6.736 16.108 6.737 16.108 6.737 16.108 C 6.738 16.107 6.74 16.106 6.741 16.104 C 6.745 16.102 6.75 16.098 6.757 16.092 C 6.77 16.082 6.789 16.067 6.813 16.048 C 6.862 16.008 6.933 15.951 7.023 15.877 C 7.203 15.728 7.459 15.512 7.765 15.24 C 8.377 14.696 9.195 13.923 10.015 13.013 C 10.832 12.104 11.662 11.047 12.288 9.933 C 12.913 8.823 13.357 7.62 13.357 6.429 L 12.857 6.429 Z M 6.429 15.714 C 6.736 15.32 6.736 15.32 6.736 15.32 C 6.736 15.32 6.736 15.32 6.736 15.32 C 6.735 15.32 6.735 15.319 6.735 15.319 C 6.734 15.319 6.734 15.318 6.732 15.317 C 6.73 15.315 6.725 15.312 6.72 15.307 C 6.708 15.298 6.691 15.285 6.669 15.267 C 6.624 15.23 6.556 15.176 6.471 15.105 C 6.299 14.964 6.053 14.756 5.756 14.492 C 5.163 13.965 4.374 13.219 3.586 12.344 C 2.797 11.467 2.019 10.471 1.44 9.442 C 0.859 8.409 0.5 7.38 0.5 6.429 L 0 6.429 L -0.5 6.429 C -0.5 7.62 -0.056 8.823 0.569 9.933 C 1.196 11.047 2.025 12.104 2.843 13.013 C 3.662 13.923 4.48 14.696 5.092 15.24 C 5.398 15.512 5.654 15.728 5.834 15.877 C 5.924 15.951 5.995 16.008 6.044 16.048 C 6.069 16.067 6.087 16.082 6.101 16.092 C 6.107 16.098 6.112 16.102 6.116 16.104 C 6.117 16.106 6.119 16.107 6.12 16.108 C 6.12 16.108 6.121 16.108 6.121 16.108 C 6.121 16.109 6.121 16.109 6.121 16.109 C 6.121 16.109 6.122 16.109 6.429 15.714 Z M 0 6.429 L 0.5 6.429 C 0.5 3.203 3.203 0.5 6.429 0.5 L 6.429 0 L 6.429 -0.5 C 2.651 -0.5 -0.5 2.651 -0.5 6.429 L 0 6.429 Z M 6.429 0 L 6.429 0.5 C 9.654 0.5 12.357 3.203 12.357 6.429 L 12.857 6.429 L 13.357 6.429 C 13.357 2.651 10.206 -0.5 6.429 -0.5 L 6.429 0 Z\" fill=\"currentColor\"></path></g><g transform=\"translate(8.143 5.286)\"><path d=\"M 2.143 4.286 L 2.143 4.786 C 3.602 4.786 4.786 3.602 4.786 2.143 L 4.286 2.143 L 3.786 2.143 C 3.786 3.05 3.05 3.786 2.143 3.786 L 2.143 4.286 Z M 4.286 2.143 L 4.786 2.143 C 4.786 0.683 3.602 -0.5 2.143 -0.5 L 2.143 0 L 2.143 0.5 C 3.05 0.5 3.786 1.236 3.786 2.143 L 4.286 2.143 Z M 2.143 0 L 2.143 -0.5 C 0.683 -0.5 -0.5 0.683 -0.5 2.143 L 0 2.143 L 0.5 2.143 C 0.5 1.236 1.236 0.5 2.143 0.5 L 2.143 0 Z M 0 2.143 L -0.5 2.143 C -0.5 3.602 0.683 4.786 2.143 4.786 L 2.143 4.286 L 2.143 3.786 C 1.236 3.786 0.5 3.05 0.5 2.143 L 0 2.143 Z\" fill=\"currentColor\"></path></g>"
  },
  "pin-small": {
    "viewBox": "0 0 13 13",
    "w": 13,
    "h": 13,
    "body": "<g transform=\"translate(2 0)\"><path d=\"M 4.5 11 L 4.193 11.395 C 4.374 11.535 4.626 11.535 4.807 11.395 L 4.5 11 Z M 9 4.5 L 8.5 4.5 C 8.5 5.13 8.261 5.825 7.861 6.536 C 7.463 7.243 6.927 7.931 6.378 8.541 C 5.832 9.148 5.283 9.666 4.871 10.033 C 4.665 10.216 4.494 10.36 4.375 10.458 C 4.316 10.507 4.269 10.545 4.238 10.57 C 4.223 10.582 4.211 10.591 4.203 10.597 C 4.2 10.6 4.197 10.602 4.195 10.604 C 4.194 10.604 4.194 10.605 4.193 10.605 C 4.193 10.605 4.193 10.605 4.193 10.605 C 4.193 10.605 4.193 10.605 4.193 10.605 C 4.193 10.605 4.193 10.605 4.5 11 C 4.807 11.395 4.807 11.395 4.807 11.395 C 4.807 11.394 4.807 11.394 4.807 11.394 C 4.808 11.394 4.808 11.394 4.808 11.394 C 4.809 11.393 4.81 11.392 4.812 11.391 C 4.814 11.389 4.818 11.386 4.823 11.382 C 4.832 11.375 4.845 11.364 4.863 11.35 C 4.898 11.323 4.948 11.282 5.012 11.229 C 5.139 11.124 5.319 10.972 5.535 10.78 C 5.967 10.397 6.543 9.852 7.122 9.209 C 7.698 8.569 8.287 7.819 8.733 7.026 C 9.176 6.238 9.5 5.37 9.5 4.5 L 9 4.5 Z M 4.5 11 C 4.807 10.605 4.807 10.605 4.807 10.605 C 4.807 10.605 4.807 10.605 4.807 10.605 C 4.807 10.605 4.807 10.605 4.807 10.605 C 4.806 10.605 4.806 10.604 4.805 10.604 C 4.803 10.602 4.8 10.6 4.797 10.597 C 4.789 10.591 4.777 10.582 4.762 10.57 C 4.731 10.545 4.684 10.507 4.625 10.458 C 4.506 10.36 4.335 10.216 4.129 10.033 C 3.717 9.666 3.168 9.148 2.622 8.541 C 2.073 7.931 1.537 7.243 1.139 6.536 C 0.739 5.825 0.5 5.13 0.5 4.5 L 0 4.5 L -0.5 4.5 C -0.5 5.37 -0.176 6.238 0.267 7.026 C 0.713 7.819 1.302 8.569 1.878 9.209 C 2.457 9.852 3.033 10.397 3.465 10.78 C 3.681 10.972 3.861 11.124 3.988 11.229 C 4.052 11.282 4.102 11.323 4.137 11.35 C 4.155 11.364 4.168 11.375 4.177 11.382 C 4.182 11.386 4.186 11.389 4.188 11.391 C 4.19 11.392 4.191 11.393 4.192 11.394 C 4.192 11.394 4.192 11.394 4.193 11.394 C 4.193 11.394 4.193 11.394 4.193 11.395 C 4.193 11.395 4.193 11.395 4.5 11 Z M 0 4.5 L 0.5 4.5 C 0.5 2.325 2.325 0.5 4.5 0.5 L 4.5 0 L 4.5 -0.5 C 1.773 -0.5 -0.5 1.773 -0.5 4.5 L 0 4.5 Z M 4.5 0 L 4.5 0.5 C 6.675 0.5 8.5 2.325 8.5 4.5 L 9 4.5 L 9.5 4.5 C 9.5 1.773 7.227 -0.5 4.5 -0.5 L 4.5 0 Z\" fill=\"currentColor\"></path></g><g transform=\"translate(5 3)\"><path d=\"M 1.5 3 L 1.5 3.5 C 2.605 3.5 3.5 2.605 3.5 1.5 L 3 1.5 L 2.5 1.5 C 2.5 2.052 2.052 2.5 1.5 2.5 L 1.5 3 Z M 3 1.5 L 3.5 1.5 C 3.5 0.395 2.605 -0.5 1.5 -0.5 L 1.5 0 L 1.5 0.5 C 2.052 0.5 2.5 0.948 2.5 1.5 L 3 1.5 Z M 1.5 0 L 1.5 -0.5 C 0.395 -0.5 -0.5 0.395 -0.5 1.5 L 0 1.5 L 0.5 1.5 C 0.5 0.948 0.948 0.5 1.5 0.5 L 1.5 0 Z M 0 1.5 L -0.5 1.5 C -0.5 2.605 0.395 3.5 1.5 3.5 L 1.5 3 L 1.5 2.5 C 0.948 2.5 0.5 2.052 0.5 1.5 L 0 1.5 Z\" fill=\"currentColor\"/></g><g transform=\"translate(0 9.5)\"><path d=\"M 10.577 -0.5 C 10.301 -0.5 10.077 -0.276 10.077 0 C 10.077 0.276 10.301 0.5 10.577 0.5 L 10.577 0 L 10.577 -0.5 Z M 11.5 0 L 11.96 -0.197 C 11.881 -0.381 11.7 -0.5 11.5 -0.5 L 11.5 0 Z M 13 3.5 L 13 4 C 13.168 4 13.325 3.916 13.417 3.775 C 13.51 3.635 13.526 3.458 13.46 3.303 L 13 3.5 Z M 0 3.5 L -0.46 3.303 C -0.526 3.458 -0.51 3.635 -0.417 3.775 C -0.325 3.916 -0.168 4 0 4 L 0 3.5 Z M 1.5 0 L 1.5 -0.5 C 1.3 -0.5 1.119 -0.381 1.04 -0.197 L 1.5 0 Z M 2.423 0.5 C 2.699 0.5 2.923 0.276 2.923 0 C 2.923 -0.276 2.699 -0.5 2.423 -0.5 L 2.423 0 L 2.423 0.5 Z M 10.577 0 L 10.577 0.5 L 11.5 0.5 L 11.5 0 L 11.5 -0.5 L 10.577 -0.5 L 10.577 0 Z M 11.5 0 L 11.04 0.197 L 12.54 3.697 L 13 3.5 L 13.46 3.303 L 11.96 -0.197 L 11.5 0 Z M 13 3.5 L 13 3 L 0 3 L 0 3.5 L 0 4 L 13 4 L 13 3.5 Z M 0 3.5 L 0.46 3.697 L 1.96 0.197 L 1.5 0 L 1.04 -0.197 L -0.46 3.303 L 0 3.5 Z M 1.5 0 L 1.5 0.5 L 2.423 0.5 L 2.423 0 L 2.423 -0.5 L 1.5 -0.5 L 1.5 0 Z\" fill=\"currentColor\"/></g>"
  },
  "chevron": {
    "viewBox": "0 0 12 20",
    "w": 12,
    "h": 20,
    "body": "<path d=\"M 11.588 0.391 C 11.458 0.267 11.304 0.169 11.135 0.102 C 10.965 0.035 10.783 0 10.599 0 C 10.416 0 10.234 0.035 10.064 0.102 C 9.894 0.169 9.74 0.267 9.611 0.391 L 0.327 9.248 C 0.223 9.347 0.141 9.464 0.085 9.593 C 0.029 9.722 0 9.86 0 10 C 0 10.139 0.029 10.278 0.085 10.407 C 0.141 10.536 0.223 10.653 0.327 10.751 L 9.611 19.608 C 10.158 20.131 11.041 20.131 11.588 19.608 C 12.135 19.086 12.135 18.244 11.588 17.722 L 3.5 9.995 L 11.599 2.267 C 12.135 1.756 12.135 0.903 11.588 0.391 Z\" fill=\"currentColor\"></path>"
  },
  "seatmap-screen": {
    "viewBox": "0 0 316 32.493",
    "w": 316,
    "h": 32.493,
    "body": "<path d=\"M -1.799 27.827 C -4.375 28.821 -5.659 31.715 -4.665 34.291 C -3.672 36.868 -0.778 38.151 1.799 37.158 L 0 32.493 L -1.799 27.827 Z M 314.234 37.17 C 316.818 38.146 319.703 36.842 320.678 34.258 C 321.653 31.675 320.349 28.79 317.766 27.815 L 316 32.493 L 314.234 37.17 Z M 0 32.493 L 1.799 37.158 C 57.04 15.857 106.472 5.099 156.325 5.001 C 206.182 4.903 256.74 15.467 314.234 37.17 L 316 32.493 L 317.766 27.815 C 259.443 5.798 207.664 -5.1 156.305 -4.999 C 104.943 -4.898 54.284 6.203 -1.799 27.827 L 0 32.493 Z\" fill=\"currentColor\"></path>"
  }
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icons/icon-data.js", error: String((e && e.message) || e) }); }

// components/media/MovieCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* card/movie — poster tile on the home grid. */
function MovieCard({
  title = 'QUEER',
  subtitle = 'QUEER',
  poster,
  width = 165,
  onClick,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    onClick: onClick,
    style: {
      width,
      borderRadius: 'var(--radius-md)',
      background: 'var(--surface-card)',
      padding: '12px 12px 28px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'flex-start',
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: poster ? undefined : 'amb-img--poster-sample',
    style: {
      alignSelf: 'stretch',
      height: 212,
      borderRadius: 2,
      background: poster ? `url(${poster}) center/cover no-repeat` : undefined
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-num)',
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1,
      color: 'var(--text-strong)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-latin)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.5,
      letterSpacing: '0.02em',
      color: 'var(--text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, subtitle)));
}
Object.assign(__ds_scope, { MovieCard, __ds_default_components_media_MovieCard_fzsthf: MovieCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/MovieCard.jsx", error: String((e && e.message) || e) }); }

// components/media/MovieTicket.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* 電影票 — the scannable ticket: poster above, perforation, detail + barcode. */
function Row({
  icon,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'row',
      gap: 8,
      alignItems: 'center'
    }
  }, icon, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-tc)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.5,
      letterSpacing: '0.02em',
      color: 'var(--text-default)',
      textAlign: 'center'
    }
  }, children));
}
function MovieTicket({
  title = 'Queer',
  venue = '國賓長春影城 1廳',
  datetime = '2025/04/11 20:00',
  seats = ['2 排 4 號', '2 排 5 號'],
  poster,
  notchColor = 'var(--surface-app)',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: 300,
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'center',
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      alignSelf: 'stretch',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      fontFamily: 'var(--font-latin)',
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.5,
      letterSpacing: '0.04em',
      color: 'var(--text-default)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 300,
      height: 556,
      borderRadius: 24.174,
      overflow: 'hidden',
      background: 'var(--surface-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: poster ? undefined : 'amb-img--poster-sample',
    style: {
      position: 'absolute',
      inset: '0 0 159.548px 0',
      background: poster ? `url(${poster}) center/cover no-repeat` : undefined
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 396.452,
      bottom: 0,
      background: 'var(--surface-app)',
      backdropFilter: 'var(--blur-sheet)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 23,
      right: 23,
      top: 8,
      height: 1,
      backgroundImage: 'repeating-linear-gradient(to right, var(--text-default) 0 9.77px, transparent 9.77px 19.54px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 67,
      right: 67,
      top: 19,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Row, {
    icon: /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "pin-small",
      width: 13,
      height: 13
    })
  }, venue), /*#__PURE__*/React.createElement(Row, {
    icon: /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "pin-small",
      width: 13,
      height: 13,
      style: {
        opacity: 0
      }
    })
  }, datetime), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, seats.map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    style: {
      borderRadius: 'var(--radius-full)',
      boxShadow: 'var(--ring-1)',
      padding: '4px 12px',
      fontFamily: 'var(--font-tc)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.2,
      color: 'var(--text-default)',
      whiteSpace: 'nowrap'
    }
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 18,
      width: 264,
      bottom: 12,
      background: 'var(--surface-inverse)',
      padding: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "amb-img--barcode",
    style: {
      width: 256,
      height: 40
    }
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: -25,
      top: 371.452,
      width: 50,
      height: 50,
      borderRadius: '50%',
      background: notchColor
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: -25,
      top: 371.452,
      width: 50,
      height: 50,
      borderRadius: '50%',
      background: notchColor
    }
  })));
}
Object.assign(__ds_scope, { MovieTicket, __ds_default_components_media_MovieTicket_qjm72l: MovieTicket });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/MovieTicket.jsx", error: String((e && e.message) || e) }); }

// components/media/TicketStub.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STUB_PATH = 'M 1.845 8.761 C 0 12.193 0 16.686 0 25.672 L 0 477.328 C 0 486.313 0 490.806 1.845 494.239 C 3.469 497.257 6.059 499.713 9.245 501.25 C 12.867 503 17.609 503 27.091 503 L 326.909 503 C 336.391 503 341.133 503 344.755 501.25 C 347.941 499.713 350.531 497.257 352.154 494.239 C 354 490.806 354 486.313 354 477.328 L 354 25.672 C 354 16.686 354 12.193 352.154 8.761 C 350.531 5.742 347.941 3.287 344.755 1.749 C 341.133 0 336.391 0 326.909 0 L 27.091 0 C 17.609 0 12.867 0 9.245 1.749 C 6.059 3.287 3.469 5.742 1.845 8.761 Z M 141.561 16.045 C 138.19 16.045 135.457 18.635 135.457 21.829 C 135.457 25.023 138.19 27.613 141.561 27.613 L 211.652 27.613 C 215.023 27.613 217.755 25.023 217.755 21.829 C 217.755 18.635 215.023 16.045 211.652 16.045 L 141.561 16.045 Z';

/* 票根 — the lanyard-style ticket badge, 354x504 with a punched hanger slot. */
function TicketStub({
  title = 'Queer',
  subtitle = 'Queer',
  venue = '台北國賓長春影城 1廳',
  datetime = '2025/04/11 20:00(五)',
  seats = ['2 排 4 號', '2 排 5 號'],
  poster,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: 'relative',
      width: 354,
      height: 504,
      color: 'var(--surface-app)',
      ...style
    }
  }), /*#__PURE__*/React.createElement("svg", {
    width: 354,
    height: 503,
    viewBox: "0 0 354 503",
    fill: "none",
    style: {
      position: 'absolute',
      left: 0,
      top: 1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: STUB_PATH,
    fill: "currentColor",
    fillRule: "evenodd"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 77,
      top: 45,
      width: 200,
      height: 435,
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: poster ? undefined : 'amb-img--poster-sample',
    style: {
      alignSelf: 'stretch',
      height: 285,
      background: poster ? `url(${poster}) center/cover no-repeat` : undefined
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-latin)',
      fontWeight: 700,
      fontSize: 32,
      lineHeight: 1.2,
      color: 'var(--text-strong)',
      textAlign: 'center',
      whiteSpace: 'nowrap'
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-latin)',
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.5,
      letterSpacing: '0.04em',
      color: 'var(--text-default)',
      textAlign: 'center',
      whiteSpace: 'nowrap'
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-tc)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.5,
      letterSpacing: '0.02em',
      color: 'var(--text-default)',
      textAlign: 'center'
    }
  }, venue), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-num)',
      fontWeight: 400,
      fontSize: 14,
      lineHeight: 1.5,
      letterSpacing: '0.02em',
      color: 'var(--text-default)',
      textAlign: 'center'
    }
  }, datetime))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'row',
      gap: 12,
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, seats.map(s => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: s
  }, s))))));
}
Object.assign(__ds_scope, { TicketStub, __ds_default_components_media_TicketStub_1rb1uq3: TicketStub });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/media/TicketStub.jsx", error: String((e && e.message) || e) }); }

// components/navigation/AppHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* header — 393x96 status-bar-inclusive app bar. Three variants. */
function IconButton({
  children,
  onClick,
  label
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": label,
    onClick: onClick,
    style: {
      width: 44,
      height: 44,
      border: 0,
      background: 'transparent',
      padding: 0,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-strong)',
      cursor: 'pointer',
      flexShrink: 0
    }
  }, children);
}
function Chevron() {
  return /*#__PURE__*/React.createElement("svg", {
    width: 11,
    height: 22,
    viewBox: "0 0 11 22",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M11 0 0 11l11 11",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }));
}
function Close() {
  return /*#__PURE__*/React.createElement("svg", {
    width: 21.357,
    height: 21.357,
    viewBox: "0 0 22 22",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21.357 0 0 21.357M0 0l21.357 21.357",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }));
}
function AppHeader({
  variant = 'home',
  title = '訂票',
  onBack,
  onSearch,
  onFavourite,
  onClose,
  style,
  ...rest
}) {
  const shell = {
    width: '100%',
    maxWidth: 393,
    height: 96,
    overflow: 'hidden',
    background: 'var(--surface-app)',
    position: 'relative',
    boxSizing: 'border-box',
    padding: '48px 20px 0',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    ...style
  };
  if (variant === 'home') {
    return /*#__PURE__*/React.createElement("header", _extends({}, rest, {
      style: shell
    }), /*#__PURE__*/React.createElement(IconButton, {
      label: "\u6211\u7684\u7968\u5238"
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "brand-ticket",
      width: 23.143,
      height: 18
    })), /*#__PURE__*/React.createElement("span", {
      className: "amb-logo-wordmark",
      "aria-label": "Ambassador",
      role: "img",
      style: {
        width: 169,
        height: 72,
        color: 'var(--text-strong)',
        flexShrink: 0,
        marginTop: -14
      }
    }), /*#__PURE__*/React.createElement(IconButton, {
      label: "\u641C\u5C0B",
      onClick: onSearch
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "search",
      width: 23,
      height: 23
    })));
  }
  if (variant === 'detail') {
    return /*#__PURE__*/React.createElement("header", _extends({}, rest, {
      style: shell
    }), /*#__PURE__*/React.createElement(IconButton, {
      label: "\u8FD4\u56DE",
      onClick: onBack
    }, /*#__PURE__*/React.createElement(Chevron, null)), /*#__PURE__*/React.createElement(IconButton, {
      label: "\u6536\u85CF",
      onClick: onFavourite
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "heart",
      width: 26,
      height: 23
    })));
  }
  return /*#__PURE__*/React.createElement("header", _extends({}, rest, {
    style: shell
  }), /*#__PURE__*/React.createElement(IconButton, {
    label: "\u8FD4\u56DE",
    onClick: onBack
  }, /*#__PURE__*/React.createElement(Chevron, null)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 61,
      textAlign: 'center',
      pointerEvents: 'none',
      fontFamily: 'var(--font-tc)',
      fontWeight: 400,
      fontSize: 16,
      lineHeight: 1.5,
      letterSpacing: '0.04em',
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement(IconButton, {
    label: "\u95DC\u9589",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Close, null)));
}
Object.assign(__ds_scope, { AppHeader, __ds_default_components_navigation_AppHeader_1tmx7yb: AppHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/AppHeader.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TabBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* footer — 393x96 bottom navigation. The active tab gets a filled 60x60 tile. */
function MemberGlyph() {
  return /*#__PURE__*/React.createElement("svg", {
    width: 20,
    height: 18.81,
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "10",
    cy: "10",
    r: "9.5",
    stroke: "currentColor"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "10",
    cy: "5.6",
    r: "3.85",
    stroke: "currentColor"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.43 16.5a7.6 7.6 0 0 1 13.14 0",
    stroke: "currentColor",
    strokeLinecap: "round"
  }));
}
function TicketsGlyph() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20.193,
      display: 'inline-block'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "tickets-back",
    width: 16.154,
    height: 16.31,
    style: {
      position: 'absolute',
      left: 0,
      top: 0
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "tickets-front",
    width: 15.385,
    height: 15.533,
    style: {
      position: 'absolute',
      left: 4.615,
      top: 4.66
    }
  }));
}
const TABS = [{
  id: 'home',
  label: '首頁'
}, {
  id: 'tickets',
  label: '我的票券'
}, {
  id: 'member',
  label: '會員設定'
}];
function TabBar({
  active = 'home',
  onSelect,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({}, rest, {
    style: {
      width: '100%',
      maxWidth: 393,
      height: 96,
      overflow: 'hidden',
      background: 'var(--surface-app)',
      padding: '8px 28px 28px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 60,
      display: 'flex',
      flexDirection: 'row',
      gap: 80,
      justifyContent: 'center',
      alignItems: 'center'
    }
  }, TABS.map(t => {
    const on = t.id === active;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      type: "button",
      onClick: () => onSelect && onSelect(t.id),
      style: {
        width: 60,
        height: 60,
        border: 0,
        cursor: 'pointer',
        borderRadius: on ? 'var(--radius-md)' : 0,
        background: on ? 'var(--surface-card)' : 'transparent',
        padding: 4,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        alignItems: 'center',
        justifyContent: 'center',
        color: on ? 'var(--text-accent)' : 'var(--text-default)'
      }
    }, t.id === 'home' && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: "home",
      width: 20,
      height: 18.81
    }), t.id === 'tickets' && /*#__PURE__*/React.createElement(TicketsGlyph, null), t.id === 'member' && /*#__PURE__*/React.createElement(MemberGlyph, null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-tc)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: 1.5,
        letterSpacing: '0.02em',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        color: 'inherit'
      }
    }, t.label));
  })));
}
Object.assign(__ds_scope, { TabBar, __ds_default_components_navigation_TabBar_4yk81x: TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TabBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mobile-app/screens.jsx
try { (() => {
/* 國賓影城 mobile app — click-through recreation.
   Every screen is composed from the design-system components; nothing is
   re-implemented locally. Loaded as a plain Babel script (lowercase filename,
   so the design-system compiler does not treat these as components). */
const {
  AppHeader,
  TabBar,
  SectionTabs,
  Button,
  Tag,
  StepProgress,
  FieldBox,
  InvoiceOptions,
  TicketTypeRow,
  MovieCard,
  TicketStub,
  MovieTicket,
  BookingSheet,
  SeatMap,
  Seat,
  Icon
} = window.AmbassadorDesignSystem_96e2d8;
const FILMS = [{
  id: 'queer',
  title: 'QUEER',
  subtitle: 'Queer',
  rating: '普遍級(G)',
  runtime: '1時40分'
}, {
  id: 'queer2',
  title: 'QUEER',
  subtitle: 'Queer',
  rating: '普遍級(G)',
  runtime: '1時40分'
}, {
  id: 'queer3',
  title: 'QUEER',
  subtitle: 'Queer',
  rating: '普遍級(G)',
  runtime: '1時40分'
}, {
  id: 'queer4',
  title: 'QUEER',
  subtitle: 'Queer',
  rating: '普遍級(G)',
  runtime: '1時40分'
}];
const Body = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minHeight: 0,
    overflowY: 'auto',
    overflowX: 'hidden',
    WebkitOverflowScrolling: 'touch',
    ...style
  }
}, children);
const Pad = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '0 var(--gutter)',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    ...style
  }
}, children);
const SectionLabel = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'var(--font-tc)',
    fontWeight: 400,
    fontSize: 16,
    lineHeight: 1.5,
    letterSpacing: '0.04em',
    color: 'var(--text-accent)'
  }
}, children);
const Footer = ({
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '16px var(--gutter) 28px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12
  }
}, children);
function HomeScreen({
  section,
  setSection,
  tab,
  setTab,
  onOpenFilm
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "home"
  }), /*#__PURE__*/React.createElement(SectionTabs, {
    active: section,
    onSelect: setSection
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 16,
      paddingBottom: 16
    }
  }, /*#__PURE__*/React.createElement(FieldBox, {
    variant: "search",
    placeholder: "\u8ACB\u8F38\u5165\u96FB\u5F71\u540D\u7A31"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 12
    }
  }, FILMS.map(f => /*#__PURE__*/React.createElement(MovieCard, {
    key: f.id,
    title: f.title,
    subtitle: f.subtitle,
    width: "100%",
    onClick: () => onOpenFilm(f)
  }))))), /*#__PURE__*/React.createElement(TabBar, {
    active: tab,
    onSelect: setTab
  }));
}
function DetailScreen({
  film,
  onBack,
  onBook,
  sheetOpen,
  sheet
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "detail",
    onBack: onBack
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement("div", {
    className: "amb-img--poster-sample",
    style: {
      width: '100%',
      aspectRatio: '2 / 3'
    }
  }), /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 20,
      paddingBottom: 24,
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-latin)',
      fontWeight: 700,
      fontSize: 32,
      lineHeight: 1.2,
      color: 'var(--text-strong)'
    }
  }, film.subtitle), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-num)',
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1,
      color: 'var(--text-muted)'
    }
  }, film.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Tag, null, film.rating), /*#__PURE__*/React.createElement(Tag, null, film.runtime)))), /*#__PURE__*/React.createElement(Footer, null, /*#__PURE__*/React.createElement(Button, {
    variant: "book",
    onClick: onBook
  }, "\u7ACB\u5373\u8A02\u4F4D")), sheetOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,.5)',
      display: 'flex',
      alignItems: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxHeight: '92%',
      overflowY: 'auto',
      boxShadow: 'var(--shadow-overlay)'
    }
  }, sheet)));
}
function SeatScreen({
  selected,
  onToggle,
  onBack,
  onClose,
  onNext
}) {
  const legend = [['available', '可供應'], ['taken', '已被訂'], ['selected', '已選擇']];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "booking",
    title: "\u8A02\u7968",
    onBack: onBack,
    onClose: onClose
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 8,
      paddingBottom: 24,
      alignItems: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(StepProgress, {
    current: 0,
    width: 280
  }), /*#__PURE__*/React.createElement(SeatMap, {
    rows: 4,
    columns: 8,
    taken: ['1-3', '1-4', '3-7'],
    selected: selected,
    onToggle: onToggle
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      justifyContent: 'center',
      flexWrap: 'wrap'
    }
  }, legend.map(([state, label]) => /*#__PURE__*/React.createElement("span", {
    key: label,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      fontSize: 14,
      color: 'var(--text-default)'
    }
  }, /*#__PURE__*/React.createElement(Seat, {
    state: state
  }), " ", label))))), /*#__PURE__*/React.createElement(Footer, null, /*#__PURE__*/React.createElement(Button, {
    variant: selected.length ? 'next' : 'disabled',
    onClick: selected.length ? onNext : undefined
  }, "\u4E0B\u4E00\u6B65")));
}
function TicketTypeScreen({
  counts,
  setCounts,
  seatCount,
  onBack,
  onClose,
  onNext
}) {
  const types = [{
    id: 'general',
    name: '全票',
    price: 380
  }, {
    id: 'cathay',
    name: '國泰世華優惠',
    price: 300
  }, {
    id: 'student',
    name: '學生票',
    price: 320
  }];
  const total = types.reduce((sum, t) => sum + (counts[t.id] || 0) * t.price, 0);
  const picked = types.reduce((sum, t) => sum + (counts[t.id] || 0), 0);
  const bump = (id, d) => setCounts(c => ({
    ...c,
    [id]: Math.max(0, (c[id] || 0) + d)
  }));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "booking",
    title: "\u8A02\u7968",
    onBack: onBack,
    onClose: onClose
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 8,
      paddingBottom: 24,
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(StepProgress, {
    current: 1,
    width: 280
  })), /*#__PURE__*/React.createElement(SectionLabel, null, "\u9078\u64C7\u7968\u7A2E\uFF08", picked, " / ", seatCount, "\uFF09"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, types.map(t => /*#__PURE__*/React.createElement(TicketTypeRow, {
    key: t.id,
    name: t.name,
    price: t.price,
    count: counts[t.id] || 0,
    onIncrement: () => picked < seatCount && bump(t.id, 1),
    onDecrement: () => bump(t.id, -1)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-tc)',
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-default)'
    }
  }, "\u5408\u8A08"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-num)',
      fontWeight: 700,
      fontSize: 20,
      color: 'var(--text-strong)'
    }
  }, "$", ' ', total)))), /*#__PURE__*/React.createElement(Footer, null, /*#__PURE__*/React.createElement(Button, {
    variant: picked === seatCount ? 'next' : 'disabled',
    onClick: picked === seatCount ? onNext : undefined
  }, "\u4E0B\u4E00\u6B65")));
}
function PaymentScreen({
  invoice,
  setInvoice,
  total,
  seats,
  onBack,
  onClose,
  onPay
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "booking",
    title: "\u8A02\u7968",
    onBack: onBack,
    onClose: onClose
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 8,
      paddingBottom: 24,
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(StepProgress, {
    current: 3,
    width: 280
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-latin)',
      fontWeight: 700,
      fontSize: 20,
      color: 'var(--text-strong)'
    }
  }, "Queer"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-default)'
    }
  }, "\u53F0\u5317\u570B\u8CD3\u9577\u6625\u5F71\u57CE 1\u5EF3"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-num)',
      fontSize: 14,
      color: 'var(--text-default)'
    }
  }, "2025/04/11 20:00(\u4E94)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      marginTop: 4
    }
  }, seats.map(s => /*#__PURE__*/React.createElement(Tag, {
    key: s
  }, s))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: 16,
      color: 'var(--text-default)'
    }
  }, "\u5408\u8A08"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-num)',
      fontWeight: 700,
      fontSize: 20,
      color: 'var(--text-strong)'
    }
  }, "$", ' ', total))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "\u767C\u7968"), /*#__PURE__*/React.createElement(InvoiceOptions, {
    value: invoice,
    onChange: setInvoice,
    fill: true
  }), invoice === '歸戶' && /*#__PURE__*/React.createElement(FieldBox, {
    variant: "input",
    placeholder: "\u8ACB\u8F38\u5165\u624B\u6A5F\u689D\u78BC\u6216\u81EA\u7136\u4EBA\u6191\u8B49"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "\u4ED8\u6B3E"), /*#__PURE__*/React.createElement(FieldBox, {
    variant: "input",
    placeholder: "\u8ACB\u8F38\u5165\u4FE1\u7528\u5361\u5361\u865F"
  })))), /*#__PURE__*/React.createElement(Footer, null, /*#__PURE__*/React.createElement(Button, {
    variant: "credit",
    onClick: onPay
  }, "\u4FE1\u7528\u5361\u4ED8\u6B3E"), /*#__PURE__*/React.createElement(Button, {
    variant: "cancel",
    onClick: onClose
  }, "\u53D6\u6D88\u4ED8\u6B3E")));
}
function MyTicketsScreen({
  tab,
  setTab,
  seats
}) {
  const [view, setView] = React.useState('stub');
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "booking",
    title: "\u6211\u7684\u7968\u5238"
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 16,
      paddingBottom: 24,
      alignItems: 'center',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, [['stub', '票根'], ['ticket', '電影票']].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    type: "button",
    onClick: () => setView(id),
    style: {
      border: 0,
      cursor: 'pointer',
      padding: '8px 16px',
      borderRadius: 'var(--radius-sm)',
      background: 'transparent',
      boxShadow: view === id ? 'var(--ring-2-selected)' : 'var(--ring-1)',
      color: view === id ? 'var(--text-accent)' : 'var(--text-default)',
      fontFamily: 'var(--font-tc)',
      fontWeight: 700,
      fontSize: 16
    }
  }, label))), /*#__PURE__*/React.createElement("div", {
    className: "fit-stub"
  }, view === 'stub' ? /*#__PURE__*/React.createElement(TicketStub, {
    seats: seats
  }) : /*#__PURE__*/React.createElement(MovieTicket, {
    seats: seats,
    notchColor: "var(--surface-app)"
  })))), /*#__PURE__*/React.createElement(TabBar, {
    active: tab,
    onSelect: setTab
  }));
}
function MemberScreen({
  tab,
  setTab
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    variant: "booking",
    title: "\u6703\u54E1\u8A2D\u5B9A"
  }), /*#__PURE__*/React.createElement(Body, null, /*#__PURE__*/React.createElement(Pad, {
    style: {
      paddingTop: 24,
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--text-muted)',
      lineHeight: 1.6
    }
  }, "\u6B64\u756B\u9762\u672A\u5728\u4F86\u6E90\u6A94\u6848\u4E2D\u8A2D\u8A08\uFF0C\u6545\u7559\u767D\u3002"))), /*#__PURE__*/React.createElement(TabBar, {
    active: tab,
    onSelect: setTab
  }));
}
function App() {
  const [screen, setScreen] = React.useState('home');
  const [tab, setTab] = React.useState('home');
  const [section, setSection] = React.useState(0);
  const [film, setFilm] = React.useState(FILMS[0]);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [date, setDate] = React.useState(0);
  const [format, setFormat] = React.useState(null);
  const [showtime, setShowtime] = React.useState(null);
  const [seats, setSeats] = React.useState([]);
  const [counts, setCounts] = React.useState({});
  const [invoice, setInvoice] = React.useState('捐贈');
  const seatLabels = seats.map(id => {
    const [r, c] = id.split('-');
    return `${r} 排 ${c} 號`;
  });
  const total = (counts.general || 0) * 380 + (counts.cathay || 0) * 300 + (counts.student || 0) * 320;
  const toggleSeat = id => setSeats(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const exit = () => {
    setScreen('home');
    setTab('home');
    setSheetOpen(false);
    setSeats([]);
    setCounts({});
    setShowtime(null);
    setFormat(null);
  };
  const onTab = t => {
    setTab(t);
    setScreen(t === 'home' ? 'home' : t === 'tickets' ? 'mytickets' : 'member');
  };
  let content;
  if (screen === 'home') {
    content = /*#__PURE__*/React.createElement(HomeScreen, {
      section: section,
      setSection: setSection,
      tab: tab,
      setTab: onTab,
      onOpenFilm: f => {
        setFilm(f);
        setScreen('detail');
      }
    });
  } else if (screen === 'detail') {
    content = /*#__PURE__*/React.createElement(DetailScreen, {
      film: film,
      onBack: () => setScreen('home'),
      onBook: () => setSheetOpen(true),
      sheetOpen: sheetOpen,
      sheet: /*#__PURE__*/React.createElement(BookingSheet, {
        selectedDate: date,
        onSelectDate: setDate,
        selectedFormat: format,
        onSelectFormat: setFormat,
        selectedShowtime: showtime,
        onSelectShowtime: setShowtime,
        onNext: () => {
          if (showtime !== null) {
            setSheetOpen(false);
            setScreen('seats');
          }
        }
      })
    });
  } else if (screen === 'seats') {
    content = /*#__PURE__*/React.createElement(SeatScreen, {
      selected: seats,
      onToggle: toggleSeat,
      onBack: () => setScreen('detail'),
      onClose: exit,
      onNext: () => setScreen('types')
    });
  } else if (screen === 'types') {
    content = /*#__PURE__*/React.createElement(TicketTypeScreen, {
      counts: counts,
      setCounts: setCounts,
      seatCount: seats.length,
      onBack: () => setScreen('seats'),
      onClose: exit,
      onNext: () => setScreen('payment')
    });
  } else if (screen === 'payment') {
    content = /*#__PURE__*/React.createElement(PaymentScreen, {
      invoice: invoice,
      setInvoice: setInvoice,
      total: total,
      seats: seatLabels,
      onBack: () => setScreen('types'),
      onClose: exit,
      onPay: () => {
        setTab('tickets');
        setScreen('mytickets');
      }
    });
  } else if (screen === 'mytickets') {
    content = /*#__PURE__*/React.createElement(MyTicketsScreen, {
      tab: tab,
      setTab: onTab,
      seats: seatLabels.length ? seatLabels : ['2 排 4 號', '2 排 5 號']
    });
  } else {
    content = /*#__PURE__*/React.createElement(MemberScreen, {
      tab: tab,
      setTab: onTab
    });
  }
  return content;
}
window.AmbAppRoot = App;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mobile-app/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.BookingSheet = __ds_scope.BookingSheet;

__ds_ns.DateChip = __ds_scope.DateChip;

__ds_ns.FormatChip = __ds_scope.FormatChip;

__ds_ns.Seat = __ds_scope.Seat;

__ds_ns.SeatMap = __ds_scope.SeatMap;

__ds_ns.ShowtimeChip = __ds_scope.ShowtimeChip;

__ds_ns.TicketTypeRow = __ds_scope.TicketTypeRow;

__ds_ns.CountBadge = __ds_scope.CountBadge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.SectionTabs = __ds_scope.SectionTabs;

__ds_ns.StepProgress = __ds_scope.StepProgress;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.FieldBox = __ds_scope.FieldBox;

__ds_ns.InvoiceOptions = __ds_scope.InvoiceOptions;

__ds_ns.SpinBox = __ds_scope.SpinBox;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.MinusIcon = __ds_scope.MinusIcon;

__ds_ns.PlusIcon = __ds_scope.PlusIcon;

__ds_ns.QuestionIcon = __ds_scope.QuestionIcon;

__ds_ns.TicketIcon = __ds_scope.TicketIcon;

__ds_ns.MovieCard = __ds_scope.MovieCard;

__ds_ns.MovieTicket = __ds_scope.MovieTicket;

__ds_ns.TicketStub = __ds_scope.TicketStub;

__ds_ns.AppHeader = __ds_scope.AppHeader;

__ds_ns.TabBar = __ds_scope.TabBar;

})();
