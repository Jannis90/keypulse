
import { KeyboardLayoutRow } from '../types';

export const KEYBOARD_LAYOUT: KeyboardLayoutRow[] = [
  {
    keys: [
      { code: 'Escape', label: 'Esc', width: 1 },
      { code: 'F1', label: 'F1', width: 1 },
      { code: 'F2', label: 'F2', width: 1 },
      { code: 'F3', label: 'F3', width: 1 },
      { code: 'F4', label: 'F4', width: 1 },
      { code: 'F5', label: 'F5', width: 1 },
      { code: 'F6', label: 'F6', width: 1 },
      { code: 'F7', label: 'F7', width: 1 },
      { code: 'F8', label: 'F8', width: 1 },
      { code: 'F9', label: 'F9', width: 1 },
      { code: 'F10', label: 'F10', width: 1 },
      { code: 'F11', label: 'F11', width: 1 },
      { code: 'F12', label: 'F12', width: 1 },
    ]
  },
  {
    keys: [
      { code: 'Backquote', label: '`', subLabel: '~', width: 1 },
      { code: 'Digit1', label: '1', subLabel: '!', width: 1 },
      { code: 'Digit2', label: '2', subLabel: '@', width: 1 },
      { code: 'Digit3', label: '3', subLabel: '#', width: 1 },
      { code: 'Digit4', label: '4', subLabel: '$', width: 1 },
      { code: 'Digit5', label: '5', subLabel: '%', width: 1 },
      { code: 'Digit6', label: '6', subLabel: '^', width: 1 },
      { code: 'Digit7', label: '7', subLabel: '&', width: 1 },
      { code: 'Digit8', label: '8', subLabel: '*', width: 1 },
      { code: 'Digit9', label: '9', subLabel: '(', width: 1 },
      { code: 'Digit0', label: '0', subLabel: ')', width: 1 },
      { code: 'Minus', label: '-', subLabel: '_', width: 1 },
      { code: 'Equal', label: '=', subLabel: '+', width: 1 },
      { code: 'Backspace', label: 'Delete', width: 2 },
    ]
  },
  {
    keys: [
      { code: 'Tab', label: 'tab', width: 1.5 },
      { code: 'KeyQ', label: 'Q', width: 1 },
      { code: 'KeyW', label: 'W', width: 1 },
      { code: 'KeyE', label: 'E', width: 1 },
      { code: 'KeyR', label: 'R', width: 1 },
      { code: 'KeyT', label: 'T', width: 1 },
      { code: 'KeyY', label: 'Y', width: 1 },
      { code: 'KeyU', label: 'U', width: 1 },
      { code: 'KeyI', label: 'I', width: 1 },
      { code: 'KeyO', label: 'O', width: 1 },
      { code: 'KeyP', label: 'P', width: 1 },
      { code: 'BracketLeft', label: '[', subLabel: '{', width: 1 },
      { code: 'BracketRight', label: ']', subLabel: '}', width: 1 },
      { code: 'Backslash', label: '\\', subLabel: '|', width: 1.5 },
    ]
  },
  {
    keys: [
      { code: 'CapsLock', label: 'caps lock', width: 1.8 },
      { code: 'KeyA', label: 'A', width: 1 },
      { code: 'KeyS', label: 'S', width: 1 },
      { code: 'KeyD', label: 'D', width: 1 },
      { code: 'KeyF', label: 'F', width: 1 },
      { code: 'KeyG', label: 'G', width: 1 },
      { code: 'KeyH', label: 'H', width: 1 },
      { code: 'KeyJ', label: 'J', width: 1 },
      { code: 'KeyK', label: 'K', width: 1 },
      { code: 'KeyL', label: 'L', width: 1 },
      { code: 'Semicolon', label: ';', subLabel: ':', width: 1 },
      { code: 'Quote', label: '\'', subLabel: '"', width: 1 },
      { code: 'Enter', label: 'return', width: 2.2 },
    ]
  },
  {
    keys: [
      { code: 'ShiftLeft', label: 'shift', width: 2.3 },
      { code: 'KeyZ', label: 'Z', width: 1 },
      { code: 'KeyX', label: 'X', width: 1 },
      { code: 'KeyC', label: 'C', width: 1 },
      { code: 'KeyV', label: 'V', width: 1 },
      { code: 'KeyB', label: 'B', width: 1 },
      { code: 'KeyN', label: 'N', width: 1 },
      { code: 'KeyM', label: 'M', width: 1 },
      { code: 'Comma', label: ',', subLabel: '<', width: 1 },
      { code: 'Period', label: '.', subLabel: '>', width: 1 },
      { code: 'Slash', label: '/', subLabel: '?', width: 1 },
      { code: 'ShiftRight', label: 'shift', width: 2.7 },
    ]
  },
  {
    keys: [
      { code: 'ControlLeft', label: 'control', width: 1.2 },
      { code: 'AltLeft', label: 'option', width: 1.2 },
      { code: 'MetaLeft', label: 'command', width: 1.5 },
      { code: 'Space', label: '', width: 6 },
      { code: 'MetaRight', label: 'command', width: 1.5 },
      { code: 'AltRight', label: 'option', width: 1.2 },
      { code: 'ArrowLeft', label: '←', width: 0.8 },
      { code: 'ArrowDown', label: '↓', width: 0.8 },
      { code: 'ArrowUp', label: '↑', width: 0.8 },
      { code: 'ArrowRight', label: '→', width: 0.8 },
    ]
  }
];
