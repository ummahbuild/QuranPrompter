#pragma once

enum class AppState {
  Boot,
  Ready,
  Playing,
  Paused,
  Navigation,
  TextMenu,
  RepeatMenu,
  Help,
  Settings,
  Diagnostics,
  ErrorSafe
};
