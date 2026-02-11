# CEF Unified Systems
Modular and organized frontend systems for SA-MP (CEF).

## Project Structure
- `/HUD`: Main status HUD (Health, Armour, Hunger, Water, ID).
- `/Bank`: Bank and ATM system interface.
- `/Board`: Pink/Purple gradient Scoreboard.
- `/Speedo`: Vehicle Speedometer system.

## Integration Note
All systems are configured to communicate with the Pawn backend using `cef_emit_event` and `cef_create_browser`. 

## IP Configuration
The current scripts are configured to use IP `192.168.1.168`.
