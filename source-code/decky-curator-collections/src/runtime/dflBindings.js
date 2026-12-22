
  var e = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  var useMemo = React.useMemo;
  var ButtonItem = DFL.ButtonItem;
  var DropdownItem = DFL.DropdownItem;
  var PanelSection = DFL.PanelSection;
  var PanelSectionRow = DFL.PanelSectionRow;
  var TextField = DFL.TextField;
  var ToggleField = DFL.ToggleField;
  function isValidReactComp(c) {
    return typeof c === "function" || (c && typeof c === "object" && c.$$typeof);
  }
  var Focusable = isValidReactComp(DFL.Focusable) ? DFL.Focusable : null;
  var DialogButton = isValidReactComp(DFL.DialogButton) ? DFL.DialogButton : null;
  var Dropdown = isValidReactComp(DFL.Dropdown) ? DFL.Dropdown : null;
  var staticClasses = DFL.staticClasses || {};
  var GamepadButton = DFL.GamepadButton || null;

