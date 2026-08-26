# Factory Test

Each finished unit should test:

1. visual inspection,
2. USB-C power/charge,
3. battery voltage/current sanity,
4. all buttons,
5. rotary encoder + press,
6. storage read/write,
7. Qur’an corpus integrity checksum,
8. speaker output,
9. projector initialization,
10. focus/readability target,
11. firmware version,
12. serial/device ID assignment if used.

Suggested failure code families:

- `Pxx` projector
- `Axx` audio
- `Sxx` storage
- `Bxx` battery/power
- `Cxx` controls
- `Qxx` content integrity
