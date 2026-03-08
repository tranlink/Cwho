// All 34 exercises from DIT633 exercises-with-tests repo
// Structured for browse + AI context

export const EXERCISES = [
  // ─── WP1 ───────────────────────────────────────────────
  {
    wp: 'WP1', id: 'wp1_ex1', title: 'If-Statements (5 Sentences)',
    type: 'C', folder: 'ex1', fileToCreate: 'main.c',
    instructions: `Write a program that reads in five different sentences from a keyboard, these sentences should be max 30 characters long.
Once it has read the sentences, it should ask for an integer number between 1 and 5 from the keyboard and print out one of these five sentences on the console depending on what number was entered. The program should check that the sentences are unique.
The program continues to ask for a new number and exits if number isn't in the interval 1 to 5.`
  },
  {
    wp: 'WP1', id: 'wp1_ex2', title: 'Encryption (ASCII Shift Cipher)',
    type: 'C', folder: 'ex2', fileToCreate: 'main.c',
    instructions: `Create a very simple encryption program. The program "shifts characters" in the ASCII-code table of a given input string.
The user enters a text and the program prints out the encrypted text. Let the program read character by character, and encrypt it. The program is repeated until EOF (Ctrl+Z on Windows, Ctrl+D on Linux).
The number of characters to shift should be provided as a program argument, e.g. my_program.exe 13.
Example: HELLO (+enter) → URYYB, Banana (+enter) → Onanan`
  },
  {
    wp: 'WP1', id: 'wp1_ex3', title: 'Guess the Number Game',
    type: 'C', folder: 'ex3', fileToCreate: 'main.c',
    instructions: `Develop a simple game where the computer creates a random integer (1..100) and the user tries to guess it.
- The computer responds "too low" or "too high" or "correct" with the guess count.
- If guesses exceed MAX_NUMBER, the round ends.
- After each round the user can play again or finish.
- Only accept numbers 1..100.
IMPORTANT: The test adds a random seed via command line arguments — make sure that works or all tests fail.`
  },
  {
    wp: 'WP1', id: 'wp1_ex4', title: 'Number Conversion (dec2bin + bin2hec)',
    type: 'C', folder: 'ex4', fileToCreate: 'dec2bin.c, bin2hec.c',
    instructions: `Write two programs that convert between number formats, usable in a pipeline.
dec2bin.exe 12 → 00001100
bin2hec.exe 00001111 → 0F
Pipeline: dec2bin.exe 12 | bin2hec.exe
Use smallest possible datatype for given number (8/16/32/64 bits).
Must be fail-safe: check correct digits, support -h for help, return 2 on failure.`
  },
  {
    wp: 'WP1', id: 'wp1_ex5', title: 'Pointers & Histogram',
    type: 'C', folder: 'ex5', fileToCreate: 'main.c',
    instructions: `Develop a program that calculates statistical values for an array of integers and plots a histogram.
Create array table[MAX] with random numbers 0..MAXNUMBER.
Write create_random(), count_frequency(), and draw_histogram() using pointers.
Example: table[]={1,2,12,5,1,0,0,5,9,12,0,2,3,0} prints frequency histogram where numbers with 0 frequency are skipped.`
  },
  {
    wp: 'WP1', id: 'wp1_bonus', title: 'Binary 0s and 1s Counter',
    type: 'C', folder: 'wp1_bonus', fileToCreate: 'main.c',
    instructions: `Write a program that counts the number of 0s and 1s in the binary representation of a decimal number.
Takes a decimal number as argument. Prints: Number, Binary (0b prefix), Number of 0s, Number of 1s.
Example: main.exe 3 → Number: 3, Binary: 0b11, Number of 0s: 0, Number of 1s: 2
Must use bit operations — no string/array conversion allowed. Leading 0s should not be counted.
Handle errors: empty argument, non-numeric argument.`
  },

  // ─── WP2 ───────────────────────────────────────────────
  {
    wp: 'WP2', id: 'wp2_ex1', title: 'Robot Control (struct + enum)',
    type: 'C', folder: 'EX1', fileToCreate: 'main.c',
    instructions: `Implement a control program for a robot. Ask for starting position (x, y: 0-99) and a string of 'm' (move) and 't' (turn 90° clockwise).
Start direction is always north. Execute instructions, print new position. Repeat until end character.
Use: enum DIRECTION {N,O,S,W}; typedef struct { int xpos; int ypos; enum DIRECTION dir; } ROBOT;
Implement move() and turn() as void functions with pointer parameters.`
  },
  {
    wp: 'WP2', id: 'wp2_ex2', title: 'Linked List (random_list + add_first)',
    type: 'C', folder: 'EX2', fileToCreate: 'main.c',
    instructions: `a) Write random_list() that creates a linked list with NUMBER records of REGTYPE (data = random 0-100).
b) Write add_first(REGTYPE *temp, int data) that adds a new record at the first position.
Use doubly-linked list with struct q { int number; struct q *next; struct q *prev; } REGTYPE;
Test both from main, print all values, free allocated memory.`
  },
  {
    wp: 'WP2', id: 'wp2_ex3', title: 'Binary File Person Database',
    type: 'C', folder: 'EX3', fileToCreate: 'main.c',
    instructions: `Write a program to manage a database of persons stored as a binary file (not text!).
Menu: 1) Create new file 2) Add person 3) Search by first/family name 4) Print all 5) Exit
Use PERSON struct: firstname[20], famname[20], pers_number[13] (yyyymmddnnnc).
Must be fail-safe: check file exists, check if list is empty.`
  },
  {
    wp: 'WP2', id: 'wp2_ex4', title: 'Bitpacking (code.c + decode.c)',
    type: 'C', folder: 'EX4', fileToCreate: 'code.c, decode.c',
    instructions: `Write two programs — one packs bits into a byte, another unpacks.
Byte layout: [engine_on:1][gear_pos:3][key_pos:2][brake1:1][brake2:1]
code.c takes 5 args → packs into byte → prints hex. Example: code 1 2 2 1 1 → AB
decode.c takes 1 hex arg → unpacks → prints Name/Value table.
Both must be fail-safe (wrong arg count, invalid values → error).`
  },
  {
    wp: 'WP2', id: 'wp2_bonus', title: 'Calendar with Enums',
    type: 'C', folder: 'wp2_bonus', fileToCreate: 'main.c',
    instructions: `Write a calendar program using enums for days (Mon-Sun) and weeks (1-5).
Increment the day every second. After Sunday, increment week and restart days. Stop at week 5.
Ask user for start day and week. Print "Week N, DayName" each second.
NOT allowed to use strings for days/weeks. Check for correct input.`
  },

  // ─── WP3 ───────────────────────────────────────────────
  {
    wp: 'WP3', id: 'wp3_ex1', title: 'LED Blink + Button (setup)',
    type: 'Arduino', folder: 'ex1', fileToCreate: 'logic.c',
    instructions: `Create a system: LED1 blinks periodically (once/second), LED2 is ON when button pressed, OFF otherwise.
Implement: void update_leds(unsigned long now_ms, int button, int *led1, int *led2, unsigned long *last_toggle);
- led1 toggles every time (now_ms - *last_toggle) >= 1000
- led2 = button value
- Update *last_toggle on toggle`
  },
  {
    wp: 'WP3', id: 'wp3_ex2', title: 'Temperature & Light Meter',
    type: 'Arduino', folder: 'ex2', fileToCreate: 'logic.c',
    instructions: `Measure light intensity and temperature, warn about deviations from normal dependency:
temp < -12°C → 0% light | -12 to 0°C → 1-20% | 0 to 20°C → 21-60% | >= 21°C → 61-100%
GREEN = normal, RED = temp too high for light, YELLOW = temp too low for light.
Implement: int classify(float temp_c, int light_pct); and void apply_leds(int result);`
  },
  {
    wp: 'WP3', id: 'wp3_ex3a', title: 'ADC to Temperature (analog)',
    type: 'Arduino', folder: 'ex3a', fileToCreate: 'logic.c',
    instructions: `Convert ADC reading to temperature using formula:
VOUT (mV) = adc_value * 5000.0 / 1024.0
Temperature (°C) = (VOUT - 500.0) / 10.0
Implement: float adc_to_temp(int adc_value);
NOT allowed to use DHT.h library.`
  },
  {
    wp: 'WP3', id: 'wp3_ex3b', title: 'Keypad Scanning (no library)',
    type: 'Arduino', folder: 'ex3b', fileToCreate: 'logic.c',
    instructions: `Design a 4x4 keypad scanning program without keypad.h library.
Rows on Port B (bits 0-3), Columns on Port D (bits 0-3) with pull-up resistors.
Implement: int scan_keypad(void); — drive one row LOW, read columns, return key char ('0'-'9','A'-'D','*','#') or NO_KEY (-1).
Also implement sim_press_key(int row, int col) test helper.`
  },
  {
    wp: 'WP3', id: 'wp3_ex4', title: 'Keypad Scanning v2 (with library)',
    type: 'Arduino', folder: 'ex4', fileToCreate: 'logic.c',
    instructions: `Use keypad.h library to make the same keypad system as Exercise 3.
Implement: char get_key(void); — wraps Keypad::getKey(), returns key char or '\\0'.
void process_key(char key); — prints key value to serial.
void sim_set_key(char key); — test helper to set simulated key press.`
  },
  {
    wp: 'WP3', id: 'wp3_ex5', title: 'Pointers and Arrays',
    type: 'C', folder: 'ex5', fileToCreate: 'main.c',
    instructions: `Create array[MAX] of random integers 1-99. Use srand(42). Print:
- Address of array, first element, last element, sizeof(int), sizeof array
- Using a pointer, print each value and its doubled value.
With srand(42) and MAX=5: array = {25, 38, 36, 3, 84}. Doubled: 50, 76, 72, 6, 168.`
  },
  {
    wp: 'WP3', id: 'wp3_ex6', title: 'String Copy (strcpy + custom)',
    type: 'C', folder: 'ex6', fileToCreate: 'main.c',
    instructions: `Read a string (max 20 chars) from keyboard. Copy it using:
a) Library strcpy()
b) Your own copyString() function (no library functions)
Print the copied string. Support input redirect: program < myfile.txt`
  },
  {
    wp: 'WP3', id: 'wp3_bonus', title: 'Matrix Addition with Pointers',
    type: 'C', folder: 'wp3_bonus', fileToCreate: 'main.c',
    instructions: `Add two matrices (max 4x4) using pointers.
Input: size (rows cols), then elements of matrix 1, then matrix 2.
Print the sum matrix.
Handle errors: non-numeric elements, wrong element count, size > 4x4.`
  },

  // ─── WP4 ───────────────────────────────────────────────
  {
    wp: 'WP4', id: 'wp4_ex1', title: 'Timer Interrupts → Temp LEDs',
    type: 'Arduino', folder: 'ex1', fileToCreate: 'logic.c',
    instructions: `Measure temperature using timer interrupts, display on 5 LEDs.
Thresholds: <0°C→0 LEDs, 0-9→1, 10-19→2, 20-29→3, 30-39→4, >=40→5.
Implement: int temp_to_led_count(float temp_c); and void apply_leds(int count); (pins 8-12).
Use different LED colors per temperature interval.`
  },
  {
    wp: 'WP4', id: 'wp4_ex2', title: 'Analog Timer (Servo)',
    type: 'Arduino', folder: 'ex2', fileToCreate: 'logic.c',
    instructions: `Implement an analog timer using a servo motor.
Implement: int seconds_to_angle(int seconds); — maps 0-59 → 0-180 degrees (angle = seconds * 180 / 59).
void format_time(int total_seconds, char *buf, int buf_size); — formats as "MM:SS" (e.g. 65 → "01:05").
Use timer interrupts.`
  },
  {
    wp: 'WP4', id: 'wp4_ex3', title: 'NeoPixel Ring (Addressable LEDs)',
    type: 'Arduino', folder: 'ex3', fileToCreate: 'logic.c',
    instructions: `Measure a sensor value and display on NeoPixel ring (12 LEDs).
Implement: int sensor_to_pixel_count(int value_pct); — maps 0-100% to 0-12 pixels (floor).
int overflow_led_state(int pixel_count); — returns 1 if all pixels lit (>=12).
void apply_display(int pixel_count); — sets pixels and overflow RED LED.`
  },
  {
    wp: 'WP4', id: 'wp4_ex4', title: 'Search & Selection Sort',
    type: 'C', folder: 'ex4', fileToCreate: 'main.c',
    instructions: `a) int search_number(int number, int tab[], int size); — returns first index of number or -1.
b) void sort(int number, int tab[]); — selection sort (find min, swap with front, repeat).
Test array: {1,2,34,5,67,3,23,12,13,10}
Output: "X found at index N" or "X not found", sorted: "1 2 3 5 10 12 13 23 34 67"`
  },
  {
    wp: 'WP4', id: 'wp4_bonus', title: 'String Permutations',
    type: 'C', folder: 'wp4_bonus', fileToCreate: 'main.c',
    instructions: `Print all permutations of a given string using pointers.
String provided as command-line argument. Max 10 characters.
Store all permutations in a large array.
Example: permuter.exe abcd → lists all 24 permutations.
Handle errors: no argument, string > 10 chars.`
  },

  // ─── WP5 ───────────────────────────────────────────────
  {
    wp: 'WP5', id: 'wp5_ex1', title: 'LED Blink + Button (Arduino Uno)',
    type: 'Arduino', folder: 'ex1', fileToCreate: 'logic.c',
    instructions: `Same as WP3/ex1: LED1 blinks periodically, LED2 tracks button.
Implement: void update_leds(unsigned long now_ms, int button, int *led1, int *led2, unsigned long *last_toggle);
18 tests: LED1 blink timing, LED2 button tracking, both simultaneously.`
  },
  {
    wp: 'WP5', id: 'wp5_ex2a', title: 'Temperature Meter (5 LEDs)',
    type: 'Arduino', folder: 'ex2a', fileToCreate: 'logic.c',
    instructions: `Measure temperature and light 5 LEDs based on ranges.
Thresholds: <0°C→0, 0-9→1, 10-19→2, 20-29→3, 30-39→4, >=40→5 LEDs.
Implement: int temp_to_led_count(float temp_c); and void apply_leds(int count); (pins 8-12).
Use delay() or interrupts for periodic checking.`
  },
  {
    wp: 'WP5', id: 'wp5_ex2b', title: 'Temperature & Light Meter',
    type: 'Arduino', folder: 'ex2b', fileToCreate: 'logic.c',
    instructions: `Same classification as WP3/ex2: temp/light dependency → GREEN/RED/YELLOW.
temp < -12°C → 0% | -12 to 0°C → 1-20% | 0 to 20°C → 21-60% | >= 21°C → 61-100%
Implement: int classify(float temp_c, int light_pct); and void apply_leds(int result);`
  },
  {
    wp: 'WP5', id: 'wp5_bonus', title: 'Elevator Byte Encoder',
    type: 'C', folder: 'wp5_bonus', fileToCreate: 'main.c',
    instructions: `Pack elevator status into one byte: [engine_on:1][floor_pos:3][door_pos:2][brake1:1][brake2:1].
Takes 5 arguments. Example: main 1 7 1 1 0 → 0xF6.
Ranges: engine_on 0-1, floor_pos 0-7, door_pos 0-3, brake1 0-1, brake2 0-1.
Print error for wrong arg count or out-of-range values.`
  },

  // ─── WP6 ───────────────────────────────────────────────
  {
    wp: 'WP6', id: 'wp6_ex1', title: 'Parking Assistance System',
    type: 'Arduino', folder: 'ex1', fileToCreate: 'logic.c',
    instructions: `Ultrasonic parking sensor with 4 LEDs and speaker.
Implement: float echo_to_distance(unsigned long echo_us); → echo_us / 58.0
int distance_to_led_count(float dist_cm); → >200→0, 101-200→1, 61-100→2, 31-60→3, <=30→4
int tone_active(float dist_cm); → 1 if <=250cm
int is_danger_zone(float dist_cm); → 1 if <25cm (blink all LEDs + panic tone)
void apply_leds(int count); → pins 2-5`
  },
  {
    wp: 'WP6', id: 'wp6_ex2', title: 'Parking Sensor (Two Arduinos)',
    type: 'Arduino', folder: 'ex2', fileToCreate: 'logic.c',
    instructions: `Split parking sensor into Sensing + Actuating Arduino with serial communication.
Sensing: echo_to_distance() + serialize_distance(float, char*, int) → writes int as string.
Actuating: parse_distance(const char*) → int, plus distance_to_led_count, tone_active, is_danger_zone, apply_leds.
22 tests covering both sides and serial round-trip.`
  },
  {
    wp: 'WP6', id: 'wp6_ex3', title: 'Stargate (NeoPixel + Keypad)',
    type: 'Arduino', folder: 'ex3', fileToCreate: 'logic.c',
    instructions: `Stargate light system with 24 RGB LEDs and 4x4 keypad.
Enter 7-digit address → dialing animation → digits lock in (2 LEDs each).
Implement: int is_valid_address(const int digits[], int len); — valid: {1,2,3,4,5,6,7}, {7,6,5,4,3,2,1}, {1,3,5,7,2,4,6}
int leds_locked_for_digit(int digit_num); → digit_num * 2
int keypad_to_digit(char key); → '1'-'9'→1-9, 'A'→10...'#'→16
int address_complete(int digits_entered); → 1 if >=7`
  },
  {
    wp: 'WP6', id: 'wp6_ex4', title: 'Pulse Oximeter',
    type: 'Arduino', folder: 'ex4', fileToCreate: 'logic.c',
    instructions: `Pulse oximeter with MAX30100 sensor.
Implement: int classify_spo2(int spo2_pct); → >=95 NORMAL, 90-94 WARNING, <90 CRITICAL
int classify_heartrate(int bpm); → 60-100 NORMAL, <60 BRADYCARDIA, >100 TACHYCARDIA
void format_reading(int spo2_pct, int bpm, char *buf, int buf_size); → "SpO2: 98% BPM: 72"`
  },
  {
    wp: 'WP6', id: 'wp6_bonus', title: 'Find & Remove Shortest String',
    type: 'C', folder: 'wp6_bonus', fileToCreate: 'main.c',
    instructions: `Read 5 strings, find shortest, remove it, print before/after arrays.
Print all 5 strings, print the removed shortest string, print remaining 4.
If tie, remove the first shortest found.
Use a separate function for finding and removing.`
  },

  // ─── WP7 ───────────────────────────────────────────────
  {
    wp: 'WP7', id: 'wp7_bonus', title: 'Fibonacci via Linked List',
    type: 'C', folder: 'wp7_bonus', fileToCreate: 'main.c',
    instructions: `Calculate Fibonacci numbers using a linked list (no recursion).
Each node stores one Fibonacci number. To compute F[k], use F[k-2] and F[k-1] from the list.
Input: main.exe 5 → Output: 3
Sequence: N=1→0, N=2→1, N=3→1, N=4→2, N=5→3, N=6→5, N=7→8, N=8→13...
Handle errors: no/too many args, non-numeric, N<=0.`
  },
];

/** Group exercises by WP for easy rendering */
export const EXERCISES_BY_WP = EXERCISES.reduce((acc, ex) => {
  if (!acc[ex.wp]) acc[ex.wp] = [];
  acc[ex.wp].push(ex);
  return acc;
}, {});

/** All unique WP labels in order */
export const WP_LIST = ['WP1', 'WP2', 'WP3', 'WP4', 'WP5', 'WP6', 'WP7'];
