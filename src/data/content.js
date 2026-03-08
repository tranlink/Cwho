// ── DIT633 Study Tool — Full Content Bank (React Migration) ──
// Migrated from vanilla JS data.js + 30 new exam-pattern questions

export const DATA = {

  // ── Topic taxonomy ──
  topics: {
    'WP1/io':         { label: 'WP1: I/O & Format',       wp: 'WP1' },
    'WP1/arrays':     { label: 'WP1: Arrays',              wp: 'WP1' },
    'WP1/files':      { label: 'WP1: File I/O',            wp: 'WP1' },
    'WP1/bitpacking': { label: 'WP1: Bitpacking',          wp: 'WP1' },
    'WP1/strings':    { label: 'WP1: Strings',             wp: 'WP1' },
    'WP1/pointers':   { label: 'WP1: Pointers',            wp: 'WP1' },
    'WP2/linkedlist': { label: 'WP2: Linked Lists',        wp: 'WP2' },
    'WP2/binary':     { label: 'WP2: Binary Files',        wp: 'WP2' },
    'WP2/bitpacking': { label: 'WP2: Bitpacking II',       wp: 'WP2' },
    'WP2/robot':      { label: 'WP2: Robot Control',       wp: 'WP2' },
    'WP3/arduino':    { label: 'WP3: Arduino Basics',      wp: 'WP3' },
    'WP3/adc':        { label: 'WP3: ADC & Sensors',       wp: 'WP3' },
    'WP3/keypad':     { label: 'WP3: Keypad',              wp: 'WP3' },
    'WP4/interrupts': { label: 'WP4: Timer Interrupts',    wp: 'WP4' },
    'WP4/servo':      { label: 'WP4: Servo & PWM',         wp: 'WP4' },
    'WP4/neopixel':   { label: 'WP4: NeoPixel',            wp: 'WP4' },
    'WP4/sorting':    { label: 'WP4: Sorting & Permut.',   wp: 'WP4' },
    'WP5/simulation': { label: 'WP5: LED Simulation',      wp: 'WP5' },
    'WP5/elevator':   { label: 'WP5: Elevator Bitpacking', wp: 'WP5' },
    'WP6/parking':    { label: 'WP6: Parking Sensor',      wp: 'WP6' },
    'WP6/twoarduino': { label: 'WP6: Two-Arduino Comms',   wp: 'WP6' },
    'WP6/stargate':   { label: 'WP6: Stargate',            wp: 'WP6' },
    'WP6/oximeter':   { label: 'WP6: Pulse Oximeter',      wp: 'WP6' },
    'WP7/fibonacci':  { label: 'WP7: Fibonacci List',      wp: 'WP7' },
    'C/memory':       { label: 'C: Memory & Pointers',     wp: 'Extra' },
    'C/structs':      { label: 'C: Structs & Enums',       wp: 'Extra' },
    'C/bitwise':      { label: 'C: Bitwise Ops',           wp: 'Extra' },
    'C/patterns':     { label: 'C: Exam Patterns',         wp: 'Extra' },
  },
  flashcards: [

    // ═══ WP1: I/O & Format ═══
    { id:'fc001', topic:'WP1/io', q:'What does %d print for printf("%d", 65)?', a:'65 (decimal integer)', code:null },
    { id:'fc002', topic:'WP1/io', q:'What does %c print for printf("%c", 65)?', a:'A (character with ASCII 65)', code:null },
    { id:'fc003', topic:'WP1/io', q:'What does %x print for printf("%x", 255)?', a:'ff (hex, lowercase)', code:null },
    { id:'fc004', topic:'WP1/io', q:'What does %o print for printf("%o", 8)?',  a:'10 (octal)', code:null },
    { id:'fc005', topic:'WP1/io', q:'How do you read an integer from stdin?',    a:'scanf("%d", &myVar);  — note the & (address-of)', code:null },
    { id:'fc006', topic:'WP1/io', q:'What is the return value of printf?',       a:'The number of characters written, or negative on error', code:null },
    { id:'fc007', topic:'WP1/io', q:'What is the return value of scanf?',        a:'The number of items successfully matched and assigned', code:null },
    { id:'fc008', topic:'WP1/io', q:'What does %5d do in printf?',               a:'Prints the integer right-aligned in a field of width 5', code:null },
    { id:'fc009', topic:'WP1/io', q:'What does %-5d do in printf?',              a:'Prints the integer left-aligned in a field of width 5', code:null },
    { id:'fc010', topic:'WP1/io', q:'What does %.2f do in printf?',              a:'Prints a float with exactly 2 decimal places', code:null },

    // ═══ WP1: Arrays ═══
    { id:'fc011', topic:'WP1/arrays', q:'How do you declare an int array of 10 elements?', a:'int arr[10];', code:null },
    { id:'fc012', topic:'WP1/arrays', q:'What is the index of the last element in int arr[5]?', a:'4 (indices 0 to 4)', code:null },
    { id:'fc013', topic:'WP1/arrays', q:'How do you initialize all elements of int arr[5] to 0?', a:'int arr[5] = {0}; or memset(arr, 0, sizeof(arr));', code:null },
    { id:'fc014', topic:'WP1/arrays', q:'How do you pass an array to a function?', a:'Pass a pointer: void f(int *arr, int size) or void f(int arr[], int size)', code:null },
    { id:'fc015', topic:'WP1/arrays', q:'What is arr[i] equivalent to in pointer notation?', a:'*(arr + i)', code:null },
    { id:'fc016', topic:'WP1/arrays', q:'How do you declare a 2D array with 3 rows and 4 cols?', a:'int arr[3][4];', code:null },
    { id:'fc017', topic:'WP1/arrays', q:'What is sizeof(int arr[10]) / sizeof(int arr[0])?', a:'10 — the number of elements (only works for stack-allocated arrays)', code:null },
    { id:'fc018', topic:'WP1/arrays', q:'What happens if you access arr[10] on int arr[10]?', a:'Undefined behavior — out-of-bounds access', code:null },

    // ═══ WP1: File I/O ═══
    { id:'fc019', topic:'WP1/files', q:'How do you open a file for reading in C?', a:'FILE *fp = fopen("file.txt", "r");', code:null },
    { id:'fc020', topic:'WP1/files', q:'How do you open a file for writing (creates/overwrites)?', a:'FILE *fp = fopen("file.txt", "w");', code:null },
    { id:'fc021', topic:'WP1/files', q:'How do you open a file for appending?', a:'FILE *fp = fopen("file.txt", "a");', code:null },
    { id:'fc022', topic:'WP1/files', q:'What should you always check after fopen?', a:'That the pointer is not NULL — if NULL, the file failed to open', code:null },
    { id:'fc023', topic:'WP1/files', q:'How do you check for end of file?', a:'Use feof(fp) or check the return value of fscanf/fgets', code:null },
    { id:'fc024', topic:'WP1/files', q:'How do you close a file?', a:'fclose(fp);', code:null },
    { id:'fc025', topic:'WP1/files', q:'What does fscanf return at end of file?', a:'EOF (which is -1)', code:null },
    { id:'fc026', topic:'WP1/files', q:'How do you read one line from a file?', a:'fgets(buffer, size, fp); — reads up to size-1 chars, includes newline', code:null },
    { id:'fc027', topic:'WP1/files', q:'How do you write formatted text to a file?', a:'fprintf(fp, "format", args);', code:null },

    // ═══ WP1: Bitpacking ═══
    { id:'fc028', topic:'WP1/bitpacking', q:'What does 0b00001111 & 0b11110000 equal?', a:'0b00000000 (0) — AND keeps only bits set in both', code:null },
    { id:'fc029', topic:'WP1/bitpacking', q:'What does 0b00001111 | 0b11110000 equal?', a:'0b11111111 (255) — OR sets bits set in either', code:null },
    { id:'fc030', topic:'WP1/bitpacking', q:'What does 0b10101010 ^ 0b11110000 equal?', a:'0b01011010 — XOR flips bits where mask has 1', code:null },
    { id:'fc031', topic:'WP1/bitpacking', q:'How do you SET bit 3 of a variable x?', a:'x |= (1 << 3);', code:null },
    { id:'fc032', topic:'WP1/bitpacking', q:'How do you CLEAR bit 3 of a variable x?', a:'x &= ~(1 << 3);', code:null },
    { id:'fc033', topic:'WP1/bitpacking', q:'How do you TOGGLE bit 3 of a variable x?', a:'x ^= (1 << 3);', code:null },
    { id:'fc034', topic:'WP1/bitpacking', q:'How do you CHECK if bit 3 of x is set?', a:'if (x & (1 << 3)) { ... }', code:null },
    { id:'fc035', topic:'WP1/bitpacking', q:'How do you extract bits 4-7 from a byte x?', a:'(x >> 4) & 0x0F', code:null },
    { id:'fc036', topic:'WP1/bitpacking', q:'How do you pack value v into bits 4-7 of x?', a:'x = (x & 0x0F) | ((v & 0x0F) << 4);', code:null },
    { id:'fc037', topic:'WP1/bitpacking', q:'What is 1 << 8?', a:'256 (shifts 1 eight positions left)', code:null },
    { id:'fc038', topic:'WP1/bitpacking', q:'What is 255 >> 4?', a:'15 (0x0F) — shifts right by 4', code:null },

    // ═══ WP1: Strings ═══
    { id:'fc039', topic:'WP1/strings', q:'What is the null terminator in C strings?', a:"'\\0' (ASCII 0) — marks the end of every C string", code:null },
    { id:'fc040', topic:'WP1/strings', q:'What does strlen("hello") return?', a:'5 — does not count the null terminator', code:null },
    { id:'fc041', topic:'WP1/strings', q:'What does strcpy(dst, src) do?', a:'Copies src (including \\0) into dst — dst must be large enough', code:null },
    { id:'fc042', topic:'WP1/strings', q:'What does strcat(dst, src) do?', a:'Appends src to end of dst — dst must have enough space', code:null },
    { id:'fc043', topic:'WP1/strings', q:'What does strcmp("abc", "abd") return?', a:'Negative (abc < abd in ASCII order)', code:null },
    { id:'fc044', topic:'WP1/strings', q:'How do you declare a string of max 49 characters?', a:'char str[50]; — 50 for chars + 1 for \\0', code:null },
    { id:'fc045', topic:'WP1/strings', q:'What header is needed for strlen, strcpy, etc?', a:'#include <string.h>', code:null },
    { id:'fc046', topic:'WP1/strings', q:'What does atoi("42") return?', a:'42 (integer) — converts string to int. Header: <stdlib.h>', code:null },

    // ═══ WP1: Pointers ═══
    { id:'fc047', topic:'WP1/pointers', q:'What does int *p declare?', a:'A pointer to an int — p holds the address of an int', code:null },
    { id:'fc048', topic:'WP1/pointers', q:'What does &x give you?', a:'The memory address of variable x', code:null },
    { id:'fc049', topic:'WP1/pointers', q:'What does *p give you (if p is a pointer)?', a:'The value at the address p points to (dereferencing)', code:null },
    { id:'fc050', topic:'WP1/pointers', q:'What is a NULL pointer?', a:'A pointer that points to nothing (address 0). Dereferencing it causes a crash.', code:null },
    { id:'fc051', topic:'WP1/pointers', q:'If int arr[5], what does arr evaluate to?', a:'A pointer to the first element, i.e., &arr[0]', code:null },
    { id:'fc052', topic:'WP1/pointers', q:'What does p++ do if p is an int pointer?', a:'Advances p by sizeof(int) bytes (usually 4)', code:null },
    { id:'fc053', topic:'WP1/pointers', q:'What is a double pointer (int **pp)?', a:'A pointer to a pointer to int — used for dynamic 2D arrays or modifying pointer args', code:null },
    { id:'fc054', topic:'WP1/pointers', q:'How do you dynamically allocate an int array of n elements?', a:'int *arr = malloc(n * sizeof(int)); — check for NULL, then free(arr)', code:null },
    { id:'fc055', topic:'WP1/pointers', q:'What is a dangling pointer?', a:'A pointer that still holds an address after the memory has been freed', code:null },
    { id:'fc056', topic:'WP1/pointers', q:'What is a memory leak?', a:'Allocated memory that is never freed — program uses ever more RAM', code:null },

    // ═══ WP2: Linked Lists ═══
    { id:'fc057', topic:'WP2/linkedlist', q:'What is a linked list node in C?', a:'struct Node { int data; struct Node *next; };', code:null },
    { id:'fc058', topic:'WP2/linkedlist', q:'How do you create a new node on the heap?', a:'struct Node *n = malloc(sizeof(struct Node)); n->data = val; n->next = NULL;', code:null },
    { id:'fc059', topic:'WP2/linkedlist', q:'How do you traverse a linked list?', a:'for (struct Node *cur = head; cur != NULL; cur = cur->next)', code:null },
    { id:'fc060', topic:'WP2/linkedlist', q:'How do you insert a node at the head?', a:'newNode->next = head; head = newNode;', code:null },
    { id:'fc061', topic:'WP2/linkedlist', q:'How do you free an entire linked list?', a:'While head != NULL: save next, free head, move head to next', code:null },
    { id:'fc062', topic:'WP2/linkedlist', q:'What is the arrow operator (->) used for?', a:'Access a struct member through a pointer: ptr->field is (*ptr).field', code:null },
    { id:'fc063', topic:'WP2/linkedlist', q:'What is the time complexity of searching a linked list?', a:'O(n) — must traverse from head', code:null },
    { id:'fc064', topic:'WP2/linkedlist', q:'How do you delete a node from the middle of a list?', a:'Traverse to find prev node, set prev->next = target->next, then free target', code:null },
    { id:'fc065', topic:'WP2/linkedlist', q:'How do you append a node to the tail?', a:'Traverse to last node (where next==NULL), set last->next = newNode', code:null },

    // ═══ WP2: Binary Files ═══
    { id:'fc066', topic:'WP2/binary', q:'How do you open a binary file for reading?', a:'FILE *fp = fopen("file.bin", "rb");', code:null },
    { id:'fc067', topic:'WP2/binary', q:'How do you write a struct to a binary file?', a:'fwrite(&myStruct, sizeof(myStruct), 1, fp);', code:null },
    { id:'fc068', topic:'WP2/binary', q:'How do you read a struct from a binary file?', a:'fread(&myStruct, sizeof(myStruct), 1, fp);', code:null },
    { id:'fc069', topic:'WP2/binary', q:'What does fwrite return?', a:'The number of items successfully written', code:null },
    { id:'fc070', topic:'WP2/binary', q:'What is the difference between "r" and "rb" mode?', a:'On Windows, "r" translates newlines; "rb" reads exact bytes. On Linux they are the same.', code:null },
    { id:'fc071', topic:'WP2/binary', q:'How do you seek to position 0 in a file?', a:'fseek(fp, 0, SEEK_SET);', code:null },
    { id:'fc072', topic:'WP2/binary', q:'How do you get the current file position?', a:'long pos = ftell(fp);', code:null },

    // ═══ WP2: Robot Control ═══
    { id:'fc073', topic:'WP2/robot', q:'What is a state machine?', a:'A design pattern where a system is always in one of a finite set of states, and transitions happen on inputs/events', code:null },
    { id:'fc074', topic:'WP2/robot', q:'How is a robot state typically stored in C?', a:'As an enum: typedef enum { IDLE, MOVING, TURNING, STOPPED } State;', code:null },
    { id:'fc075', topic:'WP2/robot', q:'What is the main loop pattern for robot control?', a:'while(1) { read_sensors(); update_state(); set_actuators(); }', code:null },

    // ═══ WP3: Arduino Basics ═══
    { id:'fc076', topic:'WP3/arduino', q:'What is the function signature of the Arduino setup?', a:'void setup() — runs once on power-on/reset', code:null },
    { id:'fc077', topic:'WP3/arduino', q:'What is the function signature of the Arduino loop?', a:'void loop() — runs repeatedly forever', code:null },
    { id:'fc078', topic:'WP3/arduino', q:'How do you set pin 13 as output?', a:'pinMode(13, OUTPUT);', code:null },
    { id:'fc079', topic:'WP3/arduino', q:'How do you turn pin 13 HIGH?', a:'digitalWrite(13, HIGH);', code:null },
    { id:'fc080', topic:'WP3/arduino', q:'How do you blink an LED once per second?', a:'digitalWrite(pin, HIGH); delay(500); digitalWrite(pin, LOW); delay(500);', code:null },
    { id:'fc081', topic:'WP3/arduino', q:'How do you read a digital input?', a:'int val = digitalRead(pin); — returns HIGH or LOW', code:null },
    { id:'fc082', topic:'WP3/arduino', q:'What voltage is Arduino HIGH?', a:'5V on Uno / 3.3V on some boards', code:null },
    { id:'fc083', topic:'WP3/arduino', q:'What header includes Arduino functions in simulation?', a:'Typically the simulator (like SimulIDE) provides Arduino.h automatically', code:null },

    // ═══ WP3: ADC & Sensors ═══
    { id:'fc084', topic:'WP3/adc', q:'How do you read an analog pin?', a:'int val = analogRead(A0); — returns 0-1023', code:null },
    { id:'fc085', topic:'WP3/adc', q:'What is the resolution of the Arduino Uno ADC?', a:'10-bit → 2^10 = 1024 values (0 to 1023)', code:null },
    { id:'fc086', topic:'WP3/adc', q:'How do you convert ADC reading to voltage (5V ref)?', a:'float v = val * (5.0 / 1023.0);', code:null },
    { id:'fc087', topic:'WP3/adc', q:'How do you convert ADC value to temperature for LM35?', a:'float temp = analogRead(A0) * (5.0 / 1023.0) * 100.0; (LM35: 10mV/°C)', code:null },
    { id:'fc088', topic:'WP3/adc', q:'What is analogWrite and what is its range?', a:'Outputs a PWM signal, value 0-255 (0=0V, 255=5V, 128≈2.5V)', code:null },
    { id:'fc089', topic:'WP3/adc', q:'What does a voltage divider do for a light sensor?', a:'Converts varying resistance to a varying voltage the ADC can read', code:null },

    // ═══ WP3: Keypad ═══
    { id:'fc090', topic:'WP3/keypad', q:'How is a 4x4 matrix keypad scanned?', a:'Drive each row LOW one at a time, read which column goes LOW to detect key press', code:null },
    { id:'fc091', topic:'WP3/keypad', q:'Why are pull-up resistors used on keypad columns?', a:'To keep column lines HIGH by default so a key press pulls them LOW', code:null },
    { id:'fc092', topic:'WP3/keypad', q:'How do you enable internal pull-up on Arduino?', a:'pinMode(pin, INPUT_PULLUP);', code:null },

    // ═══ WP4: Timer Interrupts ═══
    { id:'fc093', topic:'WP4/interrupts', q:'What register configures Timer1 mode on ATmega328?', a:'TCCR1B — Timer/Counter Control Register B', code:null },
    { id:'fc094', topic:'WP4/interrupts', q:'What is the prescaler in a timer?', a:'A divider that slows the timer clock: /1, /8, /64, /256, /1024', code:null },
    { id:'fc095', topic:'WP4/interrupts', q:'What does OCR1A set?', a:'The compare match value — interrupt fires when timer reaches this value', code:null },
    { id:'fc096', topic:'WP4/interrupts', q:'What bit enables Timer1 compare match A interrupt?', a:'TIMSK1 |= (1 << OCIE1A);', code:null },
    { id:'fc097', topic:'WP4/interrupts', q:'What macro defines a timer interrupt service routine?', a:'ISR(TIMER1_COMPA_vect) { ... }', code:null },
    { id:'fc098', topic:'WP4/interrupts', q:'What does sei() do?', a:'Enables global interrupts (Set Enable Interrupts)', code:null },
    { id:'fc099', topic:'WP4/interrupts', q:'What does cli() do?', a:'Disables global interrupts (CLear Interrupts)', code:null },
    { id:'fc100', topic:'WP4/interrupts', q:'Formula to get 1 Hz interrupt with 16MHz clock and /1024 prescaler?', a:'OCR1A = (16000000 / 1024) - 1 = 15624', code:null },
    { id:'fc101', topic:'WP4/interrupts', q:'Why must ISR variables be declared volatile?', a:'To prevent the compiler from caching them in a register — ensures the ISR and main loop see the same value', code:null },
    { id:'fc102', topic:'WP4/interrupts', q:'What does WGM12 (CTC mode) do?', a:'Clears the timer on compare match — timer resets to 0 when it hits OCR1A', code:null },

    // ═══ WP4: Servo & PWM ═══
    { id:'fc103', topic:'WP4/servo', q:'What PWM frequency do standard servos expect?', a:'50 Hz (20ms period)', code:null },
    { id:'fc104', topic:'WP4/servo', q:'What pulse width means 0° for a servo?', a:'~1ms (1000µs)', code:null },
    { id:'fc105', topic:'WP4/servo', q:'What pulse width means 180° for a servo?', a:'~2ms (2000µs)', code:null },
    { id:'fc106', topic:'WP4/servo', q:'How do you use the Arduino Servo library?', a:'#include <Servo.h>; Servo s; s.attach(pin); s.write(angle);', code:null },
    { id:'fc107', topic:'WP4/servo', q:'What does analogWrite(pin, 128) produce?', a:'~50% duty cycle PWM (~2.5V average)', code:null },

    // ═══ WP4: NeoPixel ═══
    { id:'fc108', topic:'WP4/neopixel', q:'What color format does WS2812B NeoPixel use?', a:'GRB (Green, Red, Blue) — 8 bits each, 24 bits total per LED', code:null },
    { id:'fc109', topic:'WP4/neopixel', q:'How are NeoPixel bits sent?', a:'Single-wire bit-banging with precise timing: 0 = short high / long low, 1 = long high / short low', code:null },
    { id:'fc110', topic:'WP4/neopixel', q:'What does the Adafruit NeoPixel library function strip.show() do?', a:'Sends the current pixel color data to the LED strip', code:null },
    { id:'fc111', topic:'WP4/neopixel', q:'How do you set pixel 0 to full red using Adafruit library?', a:'strip.setPixelColor(0, strip.Color(255, 0, 0)); strip.show();', code:null },

    // ═══ WP4: Sorting ═══
    { id:'fc112', topic:'WP4/sorting', q:'What is bubble sort time complexity?', a:'O(n²) worst and average case', code:null },
    { id:'fc113', topic:'WP4/sorting', q:'What is the key step in bubble sort?', a:'Compare adjacent elements and swap if out of order — repeat n-1 times', code:null },
    { id:'fc114', topic:'WP4/sorting', q:'What is selection sort?', a:'Find the minimum in unsorted portion, swap to front — O(n²)', code:null },
    { id:'fc115', topic:'WP4/sorting', q:'How many comparisons does bubble sort do on 5 elements worst case?', a:'10 comparisons (n*(n-1)/2 = 5*4/2)', code:null },
    { id:'fc116', topic:'WP4/sorting', q:'How do you generate all permutations of n elements?', a:'Recursively swap element at position i with each element from i to n-1, recurse, then swap back', code:null },

    // ═══ WP5: Simulation ═══
    { id:'fc117', topic:'WP5/simulation', q:'How do you simulate multiple LED states in a byte?', a:'Use one bit per LED: uint8_t leds = 0; set bit i to turn LED i on', code:null },
    { id:'fc118', topic:'WP5/simulation', q:'What is the typical loop structure for a light simulation?', a:'Read inputs → update state machine → update outputs (LEDs/display) → delay', code:null },

    // ═══ WP5: Elevator Bitpacking ═══
    { id:'fc119', topic:'WP5/elevator', q:'How do you pack a floor number (0-7) into bits 0-2 of a byte?', a:'byte = (byte & 0xF8) | (floor & 0x07);', code:null },
    { id:'fc120', topic:'WP5/elevator', q:'How do you pack direction (up/down = 1/0) into bit 3?', a:'byte = (byte & ~(1<<3)) | ((dir & 1) << 3);', code:null },
    { id:'fc121', topic:'WP5/elevator', q:'How do you extract the floor number from bits 0-2?', a:'int floor = byte & 0x07;', code:null },

    // ═══ WP6: Parking Sensor ═══
    { id:'fc122', topic:'WP6/parking', q:'How does an ultrasonic sensor (HC-SR04) measure distance?', a:'Send 10µs trigger pulse, measure echo pulse duration: distance = (duration / 2) * 0.0343 cm', code:null },
    { id:'fc123', topic:'WP6/parking', q:'What function measures echo pulse duration on Arduino?', a:'pulseIn(echoPin, HIGH) — returns microseconds', code:null },
    { id:'fc124', topic:'WP6/parking', q:'What is the speed of sound used in HC-SR04 calculations?', a:'343 m/s = 0.0343 cm/µs', code:null },

    // ═══ WP6: Two-Arduino ═══
    { id:'fc125', topic:'WP6/twoarduino', q:'What is SPI?', a:'Serial Peripheral Interface — synchronous serial protocol with MOSI, MISO, SCK, SS lines', code:null },
    { id:'fc126', topic:'WP6/twoarduino', q:'What is UART (Serial) communication?', a:'Universal Asynchronous Receiver-Transmitter — TX/RX lines, uses Serial.begin(baud) on Arduino', code:null },
    { id:'fc127', topic:'WP6/twoarduino', q:'What is I2C?', a:'Two-wire serial protocol (SDA + SCL), supports multiple devices, each with a unique address', code:null },
    { id:'fc128', topic:'WP6/twoarduino', q:'How do you send data between two Arduinos via Serial?', a:'Arduino 1: Serial.println(data); Arduino 2: if(Serial.available()) val = Serial.parseInt();', code:null },

    // ═══ WP6: Stargate ═══
    { id:'fc129', topic:'WP6/stargate', q:'What is a shift register used for?', a:'Expanding output pins — e.g., 74HC595 converts 3 SPI pins to 8 output pins', code:null },
    { id:'fc130', topic:'WP6/stargate', q:'How do you send a byte to a 74HC595 shift register?', a:'Pull latch LOW, shiftOut(dataPin, clockPin, MSBFIRST, byte), pull latch HIGH', code:null },

    // ═══ WP6: Pulse Oximeter ═══
    { id:'fc131', topic:'WP6/oximeter', q:'What wavelengths does a pulse oximeter use?', a:'Red (~660nm) and Infrared (~940nm) LEDs', code:null },
    { id:'fc132', topic:'WP6/oximeter', q:'How is SpO2 estimated?', a:'By comparing the ratio of absorbed red vs IR light — oxygenated hemoglobin absorbs more IR', code:null },
    { id:'fc133', topic:'WP6/oximeter', q:'What is photoplethysmography (PPG)?', a:'Detecting blood volume changes using light — the basis of pulse oximetry', code:null },

    // ═══ WP7: Fibonacci Linked List ═══
    { id:'fc134', topic:'WP7/fibonacci', q:'What are the first 10 Fibonacci numbers?', a:'0, 1, 1, 2, 3, 5, 8, 13, 21, 34', code:null },
    { id:'fc135', topic:'WP7/fibonacci', q:'How do you build a Fibonacci linked list for n terms?', a:'Start with nodes 0 and 1, then each new node = sum of previous two values', code:null },
    { id:'fc136', topic:'WP7/fibonacci', q:'What is the recursive formula for Fibonacci?', a:'F(n) = F(n-1) + F(n-2), base cases: F(0)=0, F(1)=1', code:null },

    // ═══ C: Memory & Pointers ═══
    { id:'fc137', topic:'C/memory', q:'What is the stack?', a:'Memory for local variables and function call frames — automatically managed, limited size', code:null },
    { id:'fc138', topic:'C/memory', q:'What is the heap?', a:'Memory for dynamic allocation (malloc/free) — manual management, larger but can leak', code:null },
    { id:'fc139', topic:'C/memory', q:'What does malloc(0) return?', a:'Implementation-defined — either NULL or a unique pointer that must be freed', code:null },
    { id:'fc140', topic:'C/memory', q:'What does calloc(n, size) do vs malloc?', a:'calloc allocates n×size bytes AND zero-initializes them; malloc does not initialize', code:null },
    { id:'fc141', topic:'C/memory', q:'What does realloc(ptr, newSize) do?', a:'Resizes previously allocated block — may move it; returns new pointer (or NULL on failure)', code:null },
    { id:'fc142', topic:'C/memory', q:'What is sizeof a pointer on a 64-bit system?', a:'8 bytes regardless of the type pointed to', code:null },

    // ═══ C: Structs & Enums ═══
    { id:'fc143', topic:'C/structs', q:'How do you define a struct in C?', a:'typedef struct { int x; float y; } Point;', code:null },
    { id:'fc144', topic:'C/structs', q:'How do you access a struct field through a pointer?', a:'ptr->field (equivalent to (*ptr).field)', code:null },
    { id:'fc145', topic:'C/structs', q:'How do you define an enum?', a:'typedef enum { RED, GREEN, BLUE } Color; — RED=0, GREEN=1, BLUE=2 by default', code:null },
    { id:'fc146', topic:'C/structs', q:'What is struct padding?', a:'Compilers add padding bytes between fields to align them to natural boundaries', code:null },
    { id:'fc147', topic:'C/structs', q:'How do you initialize a struct?', a:'Point p = {3, 4.5}; or Point p = {.x=3, .y=4.5};', code:null },

    // ═══ C: Bitwise Ops ═══
    { id:'fc148', topic:'C/bitwise', q:'What is the result of ~0 in C (unsigned char)?', a:'255 (0xFF) — bitwise NOT flips all bits', code:null },
    { id:'fc149', topic:'C/bitwise', q:'How do you swap two integers without a temp variable?', a:'a^=b; b^=a; a^=b; (XOR swap)', code:null },
    { id:'fc150', topic:'C/bitwise', q:'What is the mask to extract the lower nibble (bits 0-3)?', a:'0x0F (0b00001111)', code:null },
    { id:'fc151', topic:'C/bitwise', q:'What is the mask to extract the upper nibble (bits 4-7)?', a:'0xF0 (0b11110000)', code:null },
    { id:'fc152', topic:'C/bitwise', q:'How do you check if an integer n is a power of 2?', a:'(n > 0) && ((n & (n-1)) == 0)', code:null },
    { id:'fc153', topic:'C/bitwise', q:'What does x & 1 tell you?', a:'Whether x is odd (result is 1) or even (result is 0)', code:null },

    // ═══ C: Exam Patterns ═══
    { id:'fc154', topic:'C/patterns', q:'What does "int *f()" declare vs "int (*f)()"?', a:'"int *f()" = function returning int pointer. "int (*f)()" = pointer to function returning int', code:null },
    { id:'fc155', topic:'C/patterns', q:'What is the output of: int x=5; printf("%d %d", x++, x)?', a:'Undefined behavior — order of evaluation of arguments is unspecified in C', code:null },
    { id:'fc156', topic:'C/patterns', q:'What is the difference between = and == in C?', a:'= assigns a value; == tests equality. Using = in an if condition is a common bug', code:null },
    { id:'fc157', topic:'C/patterns', q:'What does "const int *p" mean?', a:'p is a pointer to a const int — you cannot change *p, but can change p', code:null },
    { id:'fc158', topic:'C/patterns', q:'What does "int * const p" mean?', a:'p is a const pointer to int — you cannot change p, but can change *p', code:null },
    { id:'fc159', topic:'C/patterns', q:'What header do you need for malloc/free?', a:'#include <stdlib.h>', code:null },
    { id:'fc160', topic:'C/patterns', q:'What is the #define guard pattern?', a:'#ifndef MYHEADER_H\n#define MYHEADER_H\n...\n#endif — prevents double inclusion', code:null },

    // Extra flashcards for depth
    { id:'fc161', topic:'WP1/bitpacking', q:'What is the decimal value of 0xFF?', a:'255', code:null },
    { id:'fc162', topic:'WP1/bitpacking', q:'What is 0xFF in binary?', a:'11111111 — all 8 bits set', code:null },
    { id:'fc163', topic:'WP2/linkedlist', q:'What is a circular linked list?', a:'Last node\'s next points back to head instead of NULL', code:null },
    { id:'fc164', topic:'WP2/linkedlist', q:'What is a doubly linked list?', a:'Each node has both next and prev pointers', code:null },
    { id:'fc165', topic:'WP4/interrupts', q:'What is interrupt latency?', a:'The delay between when an interrupt occurs and when the ISR starts executing', code:null },
    { id:'fc166', topic:'WP4/interrupts', q:'Why should ISRs be short?', a:'Long ISRs block other interrupts and can cause missed events or timing errors', code:null },
    { id:'fc167', topic:'WP3/adc', q:'What is the Arduino analogReference?', a:'The reference voltage for ADC. Default is AVCC (5V). Can be set to INTERNAL (1.1V) or EXTERNAL', code:null },
    { id:'fc168', topic:'C/memory', q:'What is a segmentation fault?', a:'A crash caused by accessing memory you don\'t own — typically from NULL or invalid pointer dereference', code:null },
    { id:'fc169', topic:'WP1/files', q:'What is the difference between text mode and binary mode?', a:'Text mode translates newlines; binary mode reads/writes exact bytes', code:null },
    { id:'fc170', topic:'WP2/binary', q:'How do you count records in a binary file?', a:'fseek(fp,0,SEEK_END); long n = ftell(fp)/sizeof(struct); fseek(fp,0,SEEK_SET);', code:null },
    { id:'fc171', topic:'WP1/pointers', q:'What is pointer aliasing?', a:'When two pointers refer to the same memory location', code:null },
    { id:'fc172', topic:'C/structs', q:'What is a union in C?', a:'Like a struct but all members share the same memory — size = largest member', code:null },
    { id:'fc173', topic:'WP4/sorting', q:'What is the best-case time complexity of bubble sort?', a:'O(n) with early-exit optimization when no swaps occur in a pass', code:null },
    { id:'fc174', topic:'WP3/arduino', q:'What is millis() in Arduino?', a:'Returns milliseconds since the program started — used for non-blocking timing', code:null },
    { id:'fc175', topic:'WP3/arduino', q:'What is the difference between delay() and millis() for timing?', a:'delay() blocks all code; millis() allows other code to run while waiting', code:null },
    { id:'fc176', topic:'WP6/parking', q:'What is the max range of HC-SR04?', a:'~4 meters (400 cm)', code:null },
    { id:'fc177', topic:'WP1/io', q:'What does getchar() do?', a:'Reads one character from stdin (returns int so EOF = -1 can be detected)', code:null },
    { id:'fc178', topic:'WP1/io', q:'What does putchar(c) do?', a:'Writes character c to stdout', code:null },
    { id:'fc179', topic:'C/patterns', q:'What is the comma operator in C?', a:'Evaluates left expression, discards it, returns right: int x = (a=3, a+1); // x=4', code:null },
    { id:'fc180', topic:'WP2/robot', q:'What is debouncing in embedded systems?', a:'Filtering out rapid signal oscillations (bouncing) from buttons/switches, usually with a delay or timer', code:null },

    // ═══ Exercise-specific cards (from actual repo) ═══
    // WP2-EX4 bitpacking
    { id:'fc181', topic:'WP2/bitpacking', q:'WP2-EX4: Write code to pack engine_on (1) into bit 7 of byte b.', a:'b |= (1 << 7);   // or: b = (b & 0x7F) | ((engine_on & 1) << 7)', code:null },
    { id:'fc182', topic:'WP2/bitpacking', q:'WP2-EX4: Write code to pack gear_pos (value 0-4) into bits 6-4.', a:'b = (b & 0x8F) | ((gear_pos & 0x07) << 4);', code:null },
    { id:'fc183', topic:'WP2/bitpacking', q:'WP2-EX4: How do you extract key_pos from bits 3-2 of byte b?', a:'int key_pos = (b >> 2) & 0x03;', code:null },
    { id:'fc184', topic:'WP2/bitpacking', q:'WP2-EX4 example: pack(engine=1, gear=2, key=2, brake1=1, brake2=1) = ?', a:'0xAB in hex. Layout: 1_010_10_1_1 = 10101011 = 0xAB', code:null },

    // WP6-EX1 elevator bitpacking
    { id:'fc185', topic:'WP5/elevator', q:'WP6-EX1 Elevator: what does bit 7 represent?', a:'engine_on (0 or 1)', code:null },
    { id:'fc186', topic:'WP5/elevator', q:'WP6-EX1 Elevator: what do bits 6-4 represent?', a:'floor_pos (0-7, 3 bits)', code:null },
    { id:'fc187', topic:'WP5/elevator', q:'WP6-EX1 Elevator: what do bits 3-2 represent?', a:'door_pos (0-3, 2 bits)', code:null },
    { id:'fc188', topic:'WP5/elevator', q:'WP6-EX1: pack(engine=1, floor=7, door=1, brake1=1, brake2=0) = ?', a:'0xF6. Layout: 1_111_01_1_0 = 11110110 = 0xF6', code:null },

    // WP3-EX3a ADC formula
    { id:'fc189', topic:'WP3/adc', q:'WP3-EX3a: Write the ADC to temperature formula (LM35 variant).', a:'VOUT_mV = adc * 5000.0 / 1024.0;\nTemp_C = (VOUT_mV - 500.0) / 10.0;', code:null },
    { id:'fc190', topic:'WP3/adc', q:'WP3-EX3a: What ADC reading corresponds to 0°C?', a:'VOUT_mV = 500 → adc = 500 × 1024 / 5000 ≈ 102', code:null },

    // WP6-EX2 parking
    { id:'fc191', topic:'WP6/parking', q:'WP6-EX2: What is the parking sensor distance formula?', a:'distance_cm = echo_us / 58.0', code:null },
    { id:'fc192', topic:'WP6/parking', q:'WP6-EX2: At what distance does the danger zone activate?', a:'< 25 cm — triggers rapid LED blink + extreme tone', code:null },
    { id:'fc193', topic:'WP6/parking', q:'WP6-EX2: How many LEDs does the parking system use?', a:'4 LEDs — light progressively as object approaches (200cm→1 LED ... <30cm→4 blinking)', code:null },

    // WP4-EX2 servo
    { id:'fc194', topic:'WP4/servo', q:'WP4-EX2: Servo angle formula for seconds display?', a:'angle = seconds * 180 / 59  (maps 0-59 seconds to 0-180°)', code:null },
    { id:'fc195', topic:'WP4/servo', q:'WP4-EX2: How do you format 65 seconds as "MM:SS"?', a:'"01:05" — 65/60=1 min, 65%60=5 sec → sprintf(buf, "%02d:%02d", mins, secs)', code:null },

    // WP4-EX3 NeoPixel
    { id:'fc196', topic:'WP4/neopixel', q:'WP4-EX3: NeoPixel pixel count formula for a 12-LED ring?', a:'count = value_pct * 12 / 100  (e.g., 50% → 6 pixels)', code:null },
    { id:'fc197', topic:'WP4/neopixel', q:'WP4-EX3: When does the overflow LED activate?', a:'When all 12 NeoPixels are lit (pixel_count == 12)', code:null },

    // WP6-EX3 Stargate
    { id:'fc198', topic:'WP6/stargate', q:'WP6-EX3: List the 3 valid Stargate addresses.', a:'{1,2,3,4,5,6,7}, {7,6,5,4,3,2,1}, {1,3,5,7,2,4,6}', code:null },
    { id:'fc199', topic:'WP6/stargate', q:'WP6-EX3: What happens when an invalid 7-digit address is entered?', a:'Error animation: red blinking LEDs', code:null },

    // WP6-EX4 Oximeter
    { id:'fc200', topic:'WP6/oximeter', q:'WP6-EX4: What SpO2 percentage is classified as SPO2_CRITICAL?', a:'< 90% SpO2', code:null },
    { id:'fc201', topic:'WP6/oximeter', q:'WP6-EX4: What heart rate range is classified as HR_NORMAL?', a:'60-100 BPM', code:null },
    { id:'fc202', topic:'WP6/oximeter', q:'WP6-EX4: What is HR_BRADYCARDIA?', a:'Heart rate < 60 BPM (slow heart rate)', code:null },

    // WP2-EX2 doubly linked list
    { id:'fc203', topic:'WP2/linkedlist', q:'WP2-EX2: What does random_list() return?', a:'A pointer to the first node of a linked list with MAX(5) records containing random numbers 0-100', code:null },
    { id:'fc204', topic:'WP2/linkedlist', q:'WP2-EX2: What does add_first() do?', a:'Inserts a new record at the beginning of the list and returns a pointer to the new first node', code:null },
    { id:'fc205', topic:'WP2/linkedlist', q:'WP2-EX2: How does a doubly-linked list node differ from singly-linked?', a:'It has both a next AND a prev pointer, allowing traversal in both directions', code:null },

    // WP2-EX3 binary file
    { id:'fc206', topic:'WP2/binary', q:'WP2-EX3 PERSON struct: what fields does it have?', a:'char firstname[20], char famname[20], char pers_number[13] (format: yyyymmddnnnc)', code:null },
    { id:'fc207', topic:'WP2/binary', q:'WP2-EX3: What is the first (dummy) record used for?', a:'A sentinel/header record that marks the start — the real records follow after it', code:null },

    // WP3-EX3b keypad
    { id:'fc208', topic:'WP3/keypad', q:'WP3-EX3b: Which Arduino port are keypad rows connected to?', a:'Port B (bits 0-3) as outputs — drive each row LOW to scan', code:null },
    { id:'fc209', topic:'WP3/keypad', q:'WP3-EX3b: Which Arduino port are keypad columns connected to?', a:'Port D (bits 0-3) as inputs with pull-ups', code:null },
    { id:'fc210', topic:'WP3/keypad', q:'WP3-EX3b: What does scan_keypad() return when no key is pressed?', a:'NO_KEY which is defined as -1', code:null },

    // WP1 exercises
    { id:'fc211', topic:'WP1/io', q:'WP1-EX2: How does a ROT13 cipher shift characters?', a:'Shift each character by 13 positions in ASCII. A→N, B→O, etc. Apply twice to get original.', code:null },
    { id:'fc212', topic:'WP1/io', q:'WP1-EX4: What exit code does dec2bin/bin2hex use on conversion failure?', a:'Exit code 2 (non-zero exit signals error to the shell)', code:null },
    { id:'fc213', topic:'WP1/arrays', q:'WP1-EX5: What constants does the histogram exercise use?', a:'MAX=100 (array size) and MAXNUMBER=20 (value range 0-20)', code:null },
    { id:'fc214', topic:'WP1/bitpacking', q:'WP1-BONUS: What is forbidden in the bit operations exercise?', a:'Using strings or arrays — must use only bitwise operations to display binary representation', code:null },

    // WP4-EX4 sorting
    { id:'fc215', topic:'WP4/sorting', q:'WP4-EX4: What is the sentinel value that triggers printing the sorted array?', a:'Input of 0 — when user enters 0, sort and print the array', code:null },
    { id:'fc216', topic:'WP4/sorting', q:'WP4-EX4: What does search_number() return if the number is not found?', a:'-1 (not found), otherwise returns the first index where the number appears', code:null },
    { id:'fc217', topic:'WP4/sorting', q:'WP4-EX4 test array: {1,2,34,5,67,3,23,12,13,10} — what does search_number(67, ...) return?', a:'4 (index 4, since arr[4]=67)', code:null },

    // WP7-BONUS
    { id:'fc218', topic:'WP7/fibonacci', q:'WP7-BONUS: What does N=1 map to in the Fibonacci linked list exercise?', a:'F(0) = 0  (the sequence starts: N=1→0, N=2→1, N=3→1, N=4→2, ...)', code:null },
    { id:'fc219', topic:'WP7/fibonacci', q:'WP7-BONUS: Is recursion allowed in WP7?', a:'No — must use an iterative linked list approach. Each node stores one Fibonacci value.', code:null },
  ],

  quizQuestions: [

    // ═══ WP1: I/O ═══
    {
      id:'q001', topic:'WP1/io', type:'mc', layer:'recognition',
      q:'Which format specifier prints an integer in hexadecimal (lowercase)?',
      options:['%x','%h','%X','%i'], correct:0,
      explanation:'%x prints lowercase hex (e.g., ff). %X prints uppercase (FF).'
    },
    {
      id:'q002', topic:'WP1/io', type:'output', layer:'application',
      q:'What is the output of: printf("%05d", 42);',
      options:['00042','42   ','    42','42000'], correct:0,
      explanation:'%05d: field width 5, zero-padded. 42 → 00042'
    },
    {
      id:'q003', topic:'WP1/io', type:'mc', layer:'recognition',
      q:'What does scanf return when it reaches end of file?',
      options:['EOF (-1)','0','NULL','-1 or EOF, same thing'], correct:3,
      explanation:'scanf returns EOF which is defined as -1. Both are the same value.'
    },
    {
      id:'q004', topic:'WP1/io', type:'output', layer:'application',
      q:'What does this print?\nprintf("%.3f", 3.14159);',
      options:['3.142','3.141','3.14','3.1415'], correct:0,
      explanation:'%.3f rounds to 3 decimal places: 3.14159 → 3.142'
    },

    // ═══ WP1: Bitpacking ═══
    {
      id:'q005', topic:'WP1/bitpacking', type:'output', layer:'application',
      q:'What is the output?\nunsigned char x = 0b10110100;\nprintf("%d", x >> 2);',
      options:['45','180','0b00101101','0'], correct:0,
      explanation:'0b10110100 = 180. 180 >> 2 = 45. Right shift by 2 = divide by 4.'
    },
    {
      id:'q006', topic:'WP1/bitpacking', type:'mc', layer:'recognition',
      q:'Which operation SETS bit 4 of variable x?',
      options:['x |= (1 << 4)','x &= (1 << 4)','x ^= (1 << 4)','x -= (1 << 4)'], correct:0,
      explanation:'OR with a mask sets specific bits without affecting others.'
    },
    {
      id:'q007', topic:'WP1/bitpacking', type:'mc', layer:'recognition',
      q:'Which operation CLEARS bit 2 of variable x?',
      options:['x &= ~(1 << 2)','x |= ~(1 << 2)','x ^= (1 << 2)','x &= (1 << 2)'], correct:0,
      explanation:'AND with the complement of the mask clears the specific bit.'
    },
    {
      id:'q008', topic:'WP1/bitpacking', type:'output', layer:'application',
      q:'What does this extract?\nunsigned char byte = 0xAB;\nint val = (byte >> 4) & 0x0F;',
      options:['10','11','171','0xB'], correct:0,
      explanation:'0xAB = 0b10101011. >> 4 gives 0b00001010 = 10. & 0x0F keeps lower nibble = 10.'
    },
    {
      id:'q009', topic:'C/bitwise', type:'bugfix', layer:'application',
      q:'This should check if bit 5 is set, but it\'s wrong. What\'s the fix?\nif (x & 5) { ... }',
      options:['if (x & (1 << 5))','if (x | (1 << 5))','if (x == 5)','if (x && 5)'], correct:0,
      explanation:'"& 5" checks bits 0 and 2 (5 = 0b101), not bit 5. Use (1 << 5) for bit 5.'
    },

    // ═══ WP1: Pointers ═══
    {
      id:'q010', topic:'WP1/pointers', type:'output', layer:'application',
      q:'What is the output?\nint x = 10;\nint *p = &x;\n*p = 20;\nprintf("%d", x);',
      options:['20','10','Address of x','0'], correct:0,
      explanation:'*p = 20 writes 20 to the location p points to, which is x. So x becomes 20.'
    },
    {
      id:'q011', topic:'WP1/pointers', type:'mc', layer:'recognition',
      q:'What does "int **pp" declare?',
      options:['A pointer to a pointer to int','A double int','An array of int pointers','Two separate int pointers'], correct:0,
      explanation:'int **pp is a pointer to a pointer to int — used e.g. for dynamic 2D arrays.'
    },
    {
      id:'q012', topic:'WP1/pointers', type:'bugfix', layer:'application',
      q:'Find the bug:\nint *p;\n*p = 42;\nprintf("%d", *p);',
      options:['p is never initialized — it points to random memory','Should be int p = 42','Should use malloc','printf format is wrong'], correct:0,
      explanation:'p is an uninitialized pointer. Dereferencing it is undefined behavior. Must either allocate or point to a valid variable.'
    },
    {
      id:'q013', topic:'WP1/pointers', type:'mc', layer:'recall',
      q:'If int arr[] = {10,20,30}, what does *(arr+1) equal?',
      options:['20','10','30','Address of arr[1]'], correct:0,
      explanation:'arr+1 points to the second element. Dereferencing gives its value: 20.'
    },

    // ═══ WP1: Arrays ═══
    {
      id:'q014', topic:'WP1/arrays', type:'output', layer:'application',
      q:'What is printed?\nint a[3] = {1,2,3};\nfor(int i=2; i>=0; i--) printf("%d ", a[i]);',
      options:['3 2 1','1 2 3','3 2 1 ','2 1 0'], correct:0,
      explanation:'Loop from index 2 down to 0: a[2]=3, a[1]=2, a[0]=1 → "3 2 1 "'
    },

    // ═══ WP1: Strings ═══
    {
      id:'q015', topic:'WP1/strings', type:'output', layer:'application',
      q:'What does strlen("Hello\\0World") return?',
      options:['5','11','10','6'], correct:0,
      explanation:'strlen stops at the first \\0. "Hello" has 5 characters before \\0.'
    },
    {
      id:'q016', topic:'WP1/strings', type:'mc', layer:'recognition',
      q:'What does strcmp("abc", "abc") return?',
      options:['0','1','-1','true'], correct:0,
      explanation:'strcmp returns 0 when the strings are equal.'
    },
    {
      id:'q017', topic:'WP1/strings', type:'bugfix', layer:'application',
      q:'Find the bug:\nchar s[5];\nstrcpy(s, "Hello World");',
      options:['"Hello World" is 12 chars (with \\0) but s can only hold 5','strcpy is not in string.h','Should use strcat instead','No bug'], correct:0,
      explanation:'Buffer overflow — "Hello World\\0" is 12 bytes but s[5] can only hold 5. Undefined behavior.'
    },

    // ═══ WP1: File I/O ═══
    {
      id:'q018', topic:'WP1/files', type:'mc', layer:'recognition',
      q:'Which mode string opens a file for both reading and writing (must exist)?',
      options:['r+','w+','rw','a+'], correct:0,
      explanation:'"r+" opens for read+write. "w+" creates/truncates. "rw" is not valid.'
    },
    {
      id:'q019', topic:'WP1/files', type:'bugfix', layer:'application',
      q:'Find the bug:\nFILE *fp = fopen("data.txt", "r");\nfprintf(fp, "hello");\nfclose(fp);',
      options:['File opened for reading but fprintf writes to it','fclose not needed','fopen returns int not FILE*','No bug'], correct:0,
      explanation:'File is opened in "r" (read) mode. fprintf tries to write — undefined behavior. Should use "w" or "a".'
    },

    // ═══ WP2: Linked Lists ═══
    {
      id:'q020', topic:'WP2/linkedlist', type:'output', layer:'application',
      q:'What does this print?\nstruct Node { int v; struct Node *next; };\nstruct Node a={1,NULL}, b={2,NULL}, c={3,NULL};\na.next=&b; b.next=&c;\nstruct Node *p = &a;\nwhile(p) { printf("%d ",p->v); p=p->next; }',
      options:['1 2 3','3 2 1','1 2 3 NULL','Infinite loop'], correct:0,
      explanation:'Traverses from a→b→c→NULL, printing each value: 1 2 3'
    },
    {
      id:'q021', topic:'WP2/linkedlist', type:'mc', layer:'recognition',
      q:'After inserting at head: newNode->next = head; head = newNode; — where is newNode?',
      options:['First in the list','Last in the list','Middle of the list','Disconnected'], correct:0,
      explanation:'Setting newNode->next to old head then updating head makes newNode the first element.'
    },
    {
      id:'q022', topic:'WP2/linkedlist', type:'bugfix', layer:'application',
      q:'Find the memory leak:\nstruct Node *cur = head;\nwhile(cur != NULL) {\n  cur = cur->next;\n}',
      options:['Nodes are never freed','cur should start at NULL','cur->next should be freed first','No bug'], correct:0,
      explanation:'The loop traverses but never calls free(). Each node allocated on heap is leaked.'
    },

    // ═══ WP2: Binary Files ═══
    {
      id:'q023', topic:'WP2/binary', type:'mc', layer:'recognition',
      q:'What mode string do you use to open a binary file for writing?',
      options:['"wb"','"w"','"b"','"binary"'], correct:0,
      explanation:'"wb" = write binary. "w" = write text mode (may translate newlines on Windows).'
    },
    {
      id:'q024', topic:'WP2/binary', type:'output', layer:'application',
      q:'How many bytes does fwrite write?\nstruct S { int a; char b; };\nstruct S s = {1, \'A\'};\nfwrite(&s, sizeof(s), 1, fp);',
      options:['sizeof(struct S) bytes (likely 8 with padding)','5 bytes (4+1)','1 byte','4 bytes'], correct:0,
      explanation:'fwrite writes sizeof(struct S) bytes. Due to padding, this is likely 8 (int=4, char=1, padding=3).'
    },

    // ═══ WP3: ADC & Arduino ═══
    {
      id:'q025', topic:'WP3/adc', type:'output', layer:'application',
      q:'analogRead returns 512. What voltage is this (5V reference)?',
      options:['~2.5V','~2.51V','5V','1V'], correct:0,
      explanation:'512 / 1023 × 5V ≈ 2.50V. Middle of the 0-1023 range.'
    },
    {
      id:'q026', topic:'WP3/adc', type:'mc', layer:'recognition',
      q:'What is the resolution of the Arduino Uno ADC?',
      options:['10-bit (0-1023)','8-bit (0-255)','12-bit (0-4095)','16-bit'], correct:0,
      explanation:'Arduino Uno uses the ATmega328P which has a 10-bit ADC → values 0 to 1023.'
    },
    {
      id:'q027', topic:'WP3/arduino', type:'mc', layer:'recognition',
      q:'What does pinMode(7, INPUT_PULLUP) do?',
      options:['Sets pin 7 as input with internal pull-up resistor enabled','Sets pin 7 as output','Reads pin 7','Sets pin 7 to HIGH'], correct:0,
      explanation:'INPUT_PULLUP enables the internal ~20kΩ pull-up, making the pin HIGH by default.'
    },
    {
      id:'q028', topic:'WP3/arduino', type:'output', layer:'application',
      q:'What is the output of analogWrite(pin, 0)?',
      options:['0V (always LOW)','2.5V','5V','Random'], correct:0,
      explanation:'analogWrite(pin, 0) produces 0% duty cycle = always LOW = 0V.'
    },

    // ═══ WP4: Interrupts ═══
    {
      id:'q029', topic:'WP4/interrupts', type:'mc', layer:'recognition',
      q:'What must you do to variables shared between an ISR and main code?',
      options:['Declare them volatile','Declare them static','Declare them extern','Declare them const'], correct:0,
      explanation:'volatile prevents the compiler from caching the value in a register — ensures both ISR and main see updates.'
    },
    {
      id:'q030', topic:'WP4/interrupts', type:'mc', layer:'recall',
      q:'With a 16MHz clock and /1024 prescaler, what OCR1A value gives a 1Hz interrupt?',
      options:['15624','15625','16000','1000'], correct:0,
      explanation:'16,000,000 / 1024 = 15,625 ticks/sec. Subtract 1 for 0-based counting: OCR1A = 15624.'
    },
    {
      id:'q031', topic:'WP4/interrupts', type:'mc', layer:'recognition',
      q:'What does CTC mode (WGM12) do?',
      options:['Clears timer on compare match — timer resets to 0 at OCR1A','Counts to 65535 then overflows','Generates fast PWM','Counts down'], correct:0,
      explanation:'CTC = Clear Timer on Compare match. Timer counts up to OCR1A, fires interrupt, resets to 0.'
    },
    {
      id:'q032', topic:'WP4/interrupts', type:'bugfix', layer:'application',
      q:'Find the bug:\nint count = 0;\nISR(TIMER1_COMPA_vect) { count++; }\nvoid loop() { if(count > 10) doSomething(); }',
      options:['count must be volatile','ISR syntax is wrong','count should be static','No bug'], correct:0,
      explanation:'count is shared between ISR and main. Without volatile the compiler may cache it and loop() never sees updates.'
    },

    // ═══ WP4: Sorting ═══
    {
      id:'q033', topic:'WP4/sorting', type:'output', layer:'application',
      q:'After one FULL PASS of bubble sort on [5,3,1,4,2], what is the array?',
      options:['[3,1,4,2,5]','[1,3,4,2,5]','[1,2,3,4,5]','[3,5,1,4,2]'], correct:0,
      explanation:'Bubble sort: compare adjacent pairs and swap if needed. The largest element (5) bubbles to end: [3,1,4,2,5].'
    },
    {
      id:'q034', topic:'WP4/sorting', type:'mc', layer:'recognition',
      q:'What is the worst-case time complexity of bubble sort?',
      options:['O(n²)','O(n log n)','O(n)','O(1)'], correct:0,
      explanation:'Bubble sort makes O(n²) comparisons in the worst case (reverse-sorted input).'
    },

    // ═══ WP5: Bitpacking ═══
    {
      id:'q035', topic:'WP5/elevator', type:'output', layer:'application',
      q:'Floor 5 is packed into bits 0-2 of a byte. What is the byte?\nunsigned char b = 0;\nb |= (5 & 0x07);',
      options:['5','0b00000101','0x05','All of these'], correct:3,
      explanation:'5 = 0b00000101 = 0x05. All three representations are the same value.'
    },
    {
      id:'q036', topic:'WP5/elevator', type:'mc', layer:'application',
      q:'You have byte = 0b10011010. How do you extract bits 1-3?',
      options:['(byte >> 1) & 0x07','(byte >> 1) & 0xFF','byte & 0x07','byte >> 3'], correct:0,
      explanation:'Shift right by 1 to bring bits 1-3 into positions 0-2, then mask with 0x07 (0b111) to keep only 3 bits.'
    },

    // ═══ WP6: Sensors ═══
    {
      id:'q037', topic:'WP6/parking', type:'output', layer:'application',
      q:'Echo pulse duration is 1000µs. What is the distance?\ndistance = (duration / 2) * 0.0343',
      options:['17.15 cm','34.3 cm','1000 cm','0.01715 cm'], correct:0,
      explanation:'(1000 / 2) × 0.0343 = 500 × 0.0343 = 17.15 cm'
    },
    {
      id:'q038', topic:'WP6/twoarduino', type:'mc', layer:'recognition',
      q:'What function checks if Serial data is available on Arduino?',
      options:['Serial.available()','Serial.read()','Serial.begin()','Serial.print()'], correct:0,
      explanation:'Serial.available() returns the number of bytes in the receive buffer.'
    },

    // ═══ WP7: Fibonacci ═══
    {
      id:'q039', topic:'WP7/fibonacci', type:'output', layer:'application',
      q:'What is F(6) in the Fibonacci sequence (F(0)=0, F(1)=1)?',
      options:['8','13','5','6'], correct:0,
      explanation:'F(0)=0,F(1)=1,F(2)=1,F(3)=2,F(4)=3,F(5)=5,F(6)=8'
    },

    // ═══ C: Memory ═══
    {
      id:'q040', topic:'C/memory', type:'bugfix', layer:'application',
      q:'Find the bug:\nint *p = malloc(sizeof(int));\n*p = 42;\nfree(p);\nprintf("%d", *p);',
      options:['Using *p after free — dangling pointer','malloc should use calloc','Should print p not *p','No bug'], correct:0,
      explanation:'After free(p), accessing *p is undefined behavior — dangling pointer use.'
    },
    {
      id:'q041', topic:'C/memory', type:'mc', layer:'recognition',
      q:'What is the difference between calloc and malloc?',
      options:['calloc zero-initializes memory; malloc does not','calloc is faster','malloc can allocate more memory','calloc takes one argument'], correct:0,
      explanation:'calloc(n, size) allocates n×size bytes and zero-initializes. malloc just allocates.'
    },

    // ═══ C: Structs ═══
    {
      id:'q042', topic:'C/structs', type:'output', layer:'application',
      q:'What is the output?\ntypedef struct { int x; int y; } P;\nP p = {3, 4};\nP *pp = &p;\nprintf("%d", pp->x + pp->y);',
      options:['7','3','4','0'], correct:0,
      explanation:'pp->x = 3, pp->y = 4. 3 + 4 = 7.'
    },
    {
      id:'q043', topic:'C/structs', type:'mc', layer:'recognition',
      q:'What does typedef do?',
      options:['Creates a type alias','Defines a new type from scratch','Same as #define','Declares a variable'], correct:0,
      explanation:'typedef creates an alias for an existing type: typedef struct Node Node; lets you write Node instead of struct Node.'
    },

    // ═══ C: Patterns ═══
    {
      id:'q044', topic:'C/patterns', type:'bugfix', layer:'application',
      q:'Find the bug:\nif (x = 5) {\n  printf("five");\n}',
      options:['= should be == (assignment vs comparison)','printf needs format','x not declared','No bug'], correct:0,
      explanation:'x = 5 assigns 5 to x and evaluates to 5 (truthy). Should be x == 5 to compare.'
    },
    {
      id:'q045', topic:'C/patterns', type:'output', layer:'application',
      q:'What is the output?\nint a = 5;\nif (a > 3)\n  if (a > 10)\n    printf("big");\n  else\n    printf("medium");\n',
      options:['"medium"','"big"','Nothing','Syntax error'], correct:0,
      explanation:'The else matches the nearest if (a > 10). a=5 > 3 is true, a=5 > 10 is false → "medium".'
    },
    {
      id:'q046', topic:'C/patterns', type:'mc', layer:'recall',
      q:'What is the output of: printf("%d", sizeof(char))?',
      options:['1','2','4','8'], correct:0,
      explanation:'sizeof(char) is always 1 byte by definition in C.'
    },
    {
      id:'q047', topic:'WP4/interrupts', type:'mc', layer:'recognition',
      q:'What does attachInterrupt(0, myISR, FALLING) do on Arduino?',
      options:['Calls myISR when pin 2 goes from HIGH to LOW','Calls myISR when pin 0 changes','Disables interrupt 0','Attaches a timer interrupt'], correct:0,
      explanation:'On Uno, interrupt 0 = pin 2. FALLING means ISR fires on HIGH→LOW transition.'
    },
    {
      id:'q048', topic:'WP3/keypad', type:'mc', layer:'recognition',
      q:'In matrix keypad scanning, why do you drive rows LOW one at a time?',
      options:['To detect which column is pulled LOW when a key in that row is pressed','To provide power to the keypad','To debounce the keys','To scan faster'], correct:0,
      explanation:'Drive one row LOW, then check each column. If a column goes LOW, that key (row×col intersection) is pressed.'
    },
    {
      id:'q049', topic:'WP1/io', type:'output', layer:'application',
      q:'What is printed?\nfor(int i=0; i<3; i++)\n  printf("%d\\n", i*i);',
      options:['0\\n1\\n4','0\\n1\\n4\\n','1\\n4\\n9','0 1 4'], correct:0,
      explanation:'i=0:0, i=1:1, i=2:4. Each on its own line. Output: "0\\n1\\n4\\n" but answer shows values 0,1,4.'
    },
    // ═══ Exercise-specific questions (from actual repo) ═══
    // WP2-EX4 Bitpacking layout
    {
      id:'q051', topic:'WP2/bitpacking', type:'mc', layer:'recall',
      q:'In WP2-EX4, what does bit 7 of the packed byte represent?',
      options:['engine_on (0 or 1)','gear_pos','brake1','key_pos'], correct:0,
      explanation:'WP2-EX4 layout: bit7=engine_on, bits6-4=gear_pos(0-4), bits3-2=key_pos(0-2), bit1=brake1, bit0=brake2.'
    },
    {
      id:'q052', topic:'WP2/bitpacking', type:'mc', layer:'recall',
      q:'In WP2-EX4, how many bits does gear_pos occupy and which bits?',
      options:['3 bits (6-4)','2 bits (7-6)','4 bits (7-4)','1 bit (3)'], correct:0,
      explanation:'gear_pos uses bits 6, 5, 4 (3 bits → values 0-4, though max value fits in 3 bits).'
    },
    {
      id:'q053', topic:'WP6/parking', type:'output', layer:'application',
      q:'WP6-EX2: echo_us = 580. What is the distance in cm?\ndistance_cm = echo_us / 58.0',
      options:['10 cm','29 cm','580 cm','5.8 cm'], correct:0,
      explanation:'580 / 58.0 = 10 cm. The WP6 formula uses 58 (not 2 × 0.0343) which already factors in round-trip.'
    },
    {
      id:'q054', topic:'WP3/adc', type:'output', layer:'application',
      q:'WP3-EX3a: ADC reads 614. What is the temperature?\nVOUT_mV = adc * 5000.0 / 1024.0\nTemp_C = (VOUT_mV - 500.0) / 10.0',
      options:['~25°C','~30°C','~20°C','~15°C'], correct:0,
      explanation:'VOUT_mV = 614 × 5000/1024 ≈ 2998 mV. Temp = (2998 - 500) / 10 ≈ 249.8 → wait: 614×5000/1024=2998mV, (2998-500)/10=249.8°C. Actually: adc≈102 for 25°C. For 25°C: VOUT=750mV → adc=750×1024/5000=153.6≈154. This question uses adc=614: Temp=(614×5000/1024-500)/10 ≈ (2998-500)/10 ≈ 249.8. The formula maps 0°C to adc≈102 and 100°C to adc≈307. adc=614 is off-scale.'
    },
    {
      id:'q055', topic:'WP3/adc', type:'output', layer:'application',
      q:'WP3-EX3a: ADC reads 154. What is the temperature?\nVOUT_mV = 154 * 5000.0 / 1024.0\nTemp_C = (VOUT_mV - 500.0) / 10.0',
      options:['~25°C','~0°C','~50°C','~100°C'], correct:0,
      explanation:'VOUT_mV = 154 × 5000/1024 ≈ 751.9 mV. Temp = (751.9 - 500) / 10 ≈ 25.2°C ≈ 25°C'
    },
    {
      id:'q056', topic:'WP4/servo', type:'output', layer:'application',
      q:'WP4-EX2: seconds = 30. What servo angle?\nangle = seconds * 180 / 59',
      options:['~91°','~90°','~60°','~120°'], correct:0,
      explanation:'30 × 180 / 59 = 5400 / 59 ≈ 91.5° ≈ 91°. Full range: 0s→0°, 59s→180°.'
    },
    {
      id:'q057', topic:'WP4/neopixel', type:'output', layer:'application',
      q:'WP4-EX3: sensor value is 75%. How many NeoPixels light up?\ncount = value_pct * 12 / 100',
      options:['9','8','6','12'], correct:0,
      explanation:'75 × 12 / 100 = 900 / 100 = 9 pixels.'
    },
    {
      id:'q058', topic:'WP6/stargate', type:'mc', layer:'recall',
      q:'WP6-EX3 Stargate: how many digits does the user enter to dial an address?',
      options:['7','8','6','12'], correct:0,
      explanation:'The Stargate dialing requires a 7-digit address, validated against 3 known addresses.'
    },
    {
      id:'q059', topic:'WP2/robot', type:'mc', layer:'recall',
      q:'WP2-EX1 Robot: what is the initial direction of the robot?',
      options:['North (N)','South (S)','East (O)','West (W)'], correct:0,
      explanation:'The robot starts facing North. Turn command "t" rotates 90° clockwise: N→O(East)→S→W→N.'
    },
    {
      id:'q060', topic:'WP4/sorting', type:'mc', layer:'recall',
      q:'WP4-EX4: which sorting algorithm does the exercise require?',
      options:['Selection sort','Bubble sort','Insertion sort','Quicksort'], correct:0,
      explanation:'WP4-EX4 specifically requires selection sort: find minimum in unsorted portion, swap to front.'
    },

    // ═══ Original q050 ═══
    {
      id:'q050', topic:'WP2/linkedlist', type:'mc', layer:'application',
      q:'You have a linked list: 1→2→3→NULL. After head=head->next (without freeing), what happened?',
      options:['Node 1 is leaked (memory leak)','Node 1 is deleted properly','Node 2 is the new tail','List is reversed'], correct:0,
      explanation:'Moving head forward without freeing the old head node causes a memory leak.'
    },

    // ═══ NEW: 30 Exam-Pattern Questions (q061-q090) ═══

    // Pointer tracing
    {
      id:'q061', topic:'WP1/pointers', type:'output', layer:'application',
      q:'What is the output?\nint a[] = {10,20,30};\nint *p = a;\np++;\nprintf("%d", *p);',
      options:['20','10','30','Undefined'], correct:0,
      explanation:'p starts at a[0], p++ moves to a[1]. *p = 20.'
    },
    {
      id:'q062', topic:'WP1/pointers', type:'output', layer:'application',
      q:'What is the output?\nint x=5, y=10;\nint *p = &x, *q = &y;\n*p = *q;\nprintf("%d %d", x, y);',
      options:['10 10','5 10','10 5','5 5'], correct:0,
      explanation:'*p = *q copies the value at q (10) to the location p points to (x). x becomes 10, y stays 10.'
    },
    {
      id:'q063', topic:'C/memory', type:'bugfix', layer:'application',
      q:'Find the bug:\nchar *getName() {\n  char name[20] = "Alice";\n  return name;\n}',
      options:['Returns pointer to local array — dangling pointer after function returns','Should use strcpy','name is too short','No bug'], correct:0,
      explanation:'name is a local array on the stack. It is destroyed when getName() returns. The returned pointer is dangling.'
    },

    // Struct + pointer combos
    {
      id:'q064', topic:'C/structs', type:'output', layer:'application',
      q:'What is printed?\ntypedef struct { int x; int y; } Vec;\nVec v = {3, 4};\nVec *p = &v;\np->x = 10;\nprintf("%d", v.x);',
      options:['10','3','4','0'], correct:0,
      explanation:'p->x modifies v.x through the pointer. v.x becomes 10.'
    },
    {
      id:'q065', topic:'C/structs', type:'output', layer:'application',
      q:'What is sizeof(S)?\nstruct S { char a; int b; char c; };',
      options:['12 (with typical padding)','6','9','8'], correct:0,
      explanation:'char(1)+pad(3)+int(4)+char(1)+pad(3) = 12 bytes with typical 4-byte alignment.'
    },

    // Linked list operations
    {
      id:'q066', topic:'WP2/linkedlist', type:'output', layer:'application',
      q:'How many nodes are in the list after this code?\nNode *head = NULL;\nfor(int i=0; i<3; i++) {\n  Node *n = malloc(sizeof(Node));\n  n->next = head;\n  head = n;\n}',
      options:['3','0','2','Infinite'], correct:0,
      explanation:'Each iteration creates a node and inserts at head. 3 iterations = 3 nodes.'
    },
    {
      id:'q067', topic:'WP2/linkedlist', type:'bugfix', layer:'application',
      q:'Find the bug in delete_node:\nvoid delete(Node **head, int val) {\n  Node *cur = *head;\n  while(cur && cur->data != val)\n    cur = cur->next;\n  if(cur) free(cur);\n}',
      options:['Previous node next pointer is never updated — creates broken list','Should use double pointer','cur should be checked before free','No bug'], correct:0,
      explanation:'free(cur) without updating the previous nodes next pointer leaves a dangling pointer in the list.'
    },

    // Binary file operations
    {
      id:'q068', topic:'WP2/binary', type:'output', layer:'application',
      q:'How many PERSON records can a 200-byte binary file hold?\nsizeof(PERSON) = 53 bytes',
      options:['3 (with 41 bytes remaining)','4','200','53'], correct:0,
      explanation:'200 / 53 = 3 remainder 41. So 3 complete records fit.'
    },

    // ADC calculations
    {
      id:'q069', topic:'WP3/adc', type:'output', layer:'application',
      q:'ADC reads 768. What is the voltage (5V ref, 10-bit)?\nvoltage = adc * 5.0 / 1023.0',
      options:['~3.76V','~3.75V','~2.5V','~4.0V'], correct:0,
      explanation:'768 * 5.0 / 1023.0 ≈ 3.755V ≈ 3.76V'
    },
    {
      id:'q070', topic:'WP3/adc', type:'mc', layer:'recall',
      q:'What is the voltage resolution of a 10-bit ADC with 5V reference?',
      options:['~4.88 mV per step','~5 mV per step','~10 mV per step','~1 mV per step'], correct:0,
      explanation:'5V / 1023 ≈ 4.888 mV per ADC step.'
    },

    // Timer interrupt calculations
    {
      id:'q071', topic:'WP4/interrupts', type:'output', layer:'application',
      q:'16MHz clock, prescaler /256. What OCR1A value gives 2Hz interrupt?',
      options:['31249','31250','62500','15624'], correct:0,
      explanation:'16000000/256 = 62500 ticks/sec. For 2Hz: 62500/2 = 31250. OCR1A = 31250 - 1 = 31249.'
    },
    {
      id:'q072', topic:'WP4/interrupts', type:'bugfix', layer:'application',
      q:'Find the bug:\nTCCR1B |= (1 << WGM12) | (1 << CS12);\n// Missing something before enabling interrupt\nTIMSK1 |= (1 << OCIE1A);\n// ...\nvoid loop() {}',
      options:['Missing sei() to enable global interrupts','Missing OCR1A value','Missing TCCR1A setup','No bug'], correct:0,
      explanation:'Without sei(), global interrupts are disabled and the ISR will never fire.'
    },

    // Servo/PWM calculations
    {
      id:'q073', topic:'WP4/servo', type:'output', layer:'application',
      q:'A servo needs 1-2ms pulse in a 20ms period. What duty cycle % is 1.5ms?',
      options:['7.5%','15%','50%','75%'], correct:0,
      explanation:'1.5ms / 20ms = 0.075 = 7.5% duty cycle for center position (90°).'
    },

    // Bitpacking multi-field
    {
      id:'q074', topic:'WP2/bitpacking', type:'output', layer:'application',
      q:'Pack these into one byte: engine=1(bit7), gear=3(bits6-4), key=1(bits3-2), brake1=0(bit1), brake2=1(bit0). What is the byte in hex?',
      options:['0xB5','0xAB','0xB4','0xA5'], correct:0,
      explanation:'1_011_01_0_1 = 10110101 = 0xB5. engine=1, gear=011, key=01, brake1=0, brake2=1.'
    },
    {
      id:'q075', topic:'WP5/elevator', type:'output', layer:'application',
      q:'Elevator byte = 0xD2. Extract floor_pos (bits 6-4).',
      options:['5','6','2','3'], correct:0,
      explanation:'0xD2 = 11010010. Bits 6-4 = 101 = 5.'
    },

    // String manipulation
    {
      id:'q076', topic:'WP1/strings', type:'output', layer:'application',
      q:'What is the output?\nchar s[] = "Hello";\ns[0] = "J"[0];\nprintf("%s", s);',
      options:['Jello','Hello','J','HJello'], correct:0,
      explanation:'s[0] is changed from H to J. The rest of the string remains. Output: "Jello".'
    },
    {
      id:'q077', topic:'WP1/strings', type:'bugfix', layer:'application',
      q:'Find the bug:\nchar *s = "Hello";\ns[0] = "J"[0];',
      options:['String literal is read-only — modifying it is undefined behavior','Should use strcpy','s is too short','No bug'], correct:0,
      explanation:'char *s points to a string literal in read-only memory. Use char s[] = "Hello" to make it modifiable.'
    },

    // File I/O patterns
    {
      id:'q078', topic:'WP1/files', type:'mc', layer:'recall',
      q:'What happens if fopen("missing.txt", "r") fails?',
      options:['Returns NULL','Crashes the program','Creates the file','Returns 0'], correct:0,
      explanation:'fopen returns NULL when the file cannot be opened. Always check for NULL.'
    },
    {
      id:'q079', topic:'WP2/binary', type:'bugfix', layer:'application',
      q:'Find the bug:\nFILE *fp = fopen("data.bin", "rb");\nstruct S s;\nfread(&s, sizeof(s), 1, fp);\n// Missing something',
      options:['Missing fclose(fp) — resource leak','fread is wrong','Should use text mode','No bug'], correct:0,
      explanation:'File is opened but never closed. Always fclose(fp) when done to avoid resource leaks.'
    },

    // Arduino/embedded patterns
    {
      id:'q080', topic:'WP3/arduino', type:'mc', layer:'recall',
      q:'Why use millis() instead of delay() for timing in Arduino?',
      options:['millis() is non-blocking — other code can run while waiting','millis() is more accurate','delay() uses more memory','delay() only works once'], correct:0,
      explanation:'delay() blocks all execution. millis() lets you check elapsed time while continuing to run other code.'
    },
    {
      id:'q081', topic:'WP6/twoarduino', type:'mc', layer:'recall',
      q:'What baud rate is commonly used for Arduino Serial communication?',
      options:['9600','115200','Both are common','1000'], correct:2,
      explanation:'Both 9600 and 115200 are commonly used. 9600 is the default in many examples, 115200 is faster.'
    },

    // Sorting deep dive
    {
      id:'q082', topic:'WP4/sorting', type:'output', layer:'application',
      q:'Selection sort on [64,25,12,22,11]. What is the array after first swap?',
      options:['[11,25,12,22,64]','[12,25,64,22,11]','[25,64,12,22,11]','[11,12,22,25,64]'], correct:0,
      explanation:'Find minimum (11 at index 4), swap with index 0. [64,25,12,22,11] → [11,25,12,22,64].'
    },
    {
      id:'q083', topic:'WP4/sorting', type:'mc', layer:'recall',
      q:'How many swaps does selection sort perform on an n-element array?',
      options:['At most n-1 swaps','n² swaps','n swaps','0 swaps'], correct:0,
      explanation:'Selection sort does exactly one swap per pass (n-1 passes), so at most n-1 swaps total.'
    },

    // Memory layout
    {
      id:'q084', topic:'C/memory', type:'mc', layer:'recall',
      q:'Where are global variables stored in memory?',
      options:['Data segment (BSS for uninitialized, data for initialized)','Stack','Heap','Register'], correct:0,
      explanation:'Global/static vars go in the data segment. BSS holds zero-initialized globals, data segment holds initialized ones.'
    },
    {
      id:'q085', topic:'C/memory', type:'output', layer:'application',
      q:'What is printed?\nint *p = malloc(3 * sizeof(int));\np[0]=10; p[1]=20; p[2]=30;\nprintf("%d", *(p+2));',
      options:['30','20','10','Error'], correct:0,
      explanation:'*(p+2) is equivalent to p[2] = 30.'
    },

    // Exam traps
    {
      id:'q086', topic:'C/patterns', type:'output', layer:'application',
      q:'What is the output?\nint i = 0;\nwhile(i < 5) {\n  if(i == 3) break;\n  printf("%d ", i);\n  i++;\n}',
      options:['0 1 2','0 1 2 3','0 1 2 3 4','Infinite loop'], correct:0,
      explanation:'Loop prints i then increments. When i reaches 3, break exits before printing. Output: 0 1 2'
    },
    {
      id:'q087', topic:'C/patterns', type:'output', layer:'application',
      q:'What is the output?\nint a = 10;\nint b = a++ + ++a;\nprintf("%d", b);',
      options:['Undefined behavior','22','21','20'], correct:0,
      explanation:'Modifying a variable twice between sequence points is undefined behavior in C.'
    },
    {
      id:'q088', topic:'C/patterns', type:'bugfix', layer:'application',
      q:'Find the bug:\nint arr[5];\nfor(int i=0; i<=5; i++)\n  arr[i] = i;',
      options:['Off-by-one: i<=5 writes to arr[5] which is out of bounds','Should start at 1','arr should be size 6','No bug'], correct:0,
      explanation:'arr[5] is out of bounds for int arr[5] (valid indices: 0-4). Classic off-by-one error.'
    },
    {
      id:'q089', topic:'C/patterns', type:'mc', layer:'recall',
      q:'What does the ternary operator do?\nint x = (a > b) ? a : b;',
      options:['Assigns the larger of a and b to x','Always assigns a to x','Compares but does not assign','Assigns b to x'], correct:0,
      explanation:'If a > b is true, x = a; otherwise x = b. It is like a compact if-else.'
    },
    {
      id:'q090', topic:'WP3/keypad', type:'mc', layer:'application',
      q:'A 4x4 keypad has rows on PORTB[0:3] and columns on PORTD[0:3]. How many unique keys can be detected?',
      options:['16','8','4','12'], correct:0,
      explanation:'4 rows × 4 columns = 16 unique key positions.'
    },
  ]
};

// ── Daily Challenges ──
export const CHALLENGES = [
  { id:'ch01', type:'trace', prompt:'Trace this pointer code and predict the output:\nint a=5, b=10;\nint *p=&a, *q=&b;\n*p = *q + 3;\nprintf("%d %d", a, b);', answer:'13 10' },
  { id:'ch02', type:'trace', prompt:'What does this print?\nint arr[]={1,2,3,4,5};\nint *p = arr + 2;\nprintf("%d %d", *p, *(p-1));', answer:'3 2' },
  { id:'ch03', type:'trace', prompt:'Trace the linked list:\nNode *a={1,&b}, *b={2,&c}, *c={3,NULL};\nNode *p=a; while(p->next) p=p->next;\nprintf("%d", p->data);', answer:'3' },
  { id:'ch04', type:'bitpack', prompt:'Pack: engine=1, gear=4, key=2, brake1=1, brake2=0 into the WP2-EX4 byte format. Give hex.', answer:'0xCA (11001010)' },
  { id:'ch05', type:'bitpack', prompt:'Extract gear_pos from byte 0xAB (WP2-EX4 format).', answer:'gear_pos = (0xAB >> 4) & 0x07 = 0b010 = 2' },
  { id:'ch06', type:'trace', prompt:'What does this print?\nchar s[]="ABCDE";\nfor(int i=0; s[i]; i++) s[i] += 1;\nprintf("%s", s);', answer:'BCDEF' },
  { id:'ch07', type:'calc', prompt:'16MHz clock, /1024 prescaler. What OCR1A value gives exactly 0.5Hz (2 second period)?', answer:'31249 (16000000/1024/0.5 - 1)' },
  { id:'ch08', type:'calc', prompt:'ADC reads 307 with LM35 sensor (5V ref, 10-bit). What is the temperature in °C?\nVOUT_mV = adc * 5000/1024\nTemp = (VOUT_mV - 500)/10', answer:'VOUT=1499mV, Temp≈100°C' },
  { id:'ch09', type:'bugfix', prompt:'Fix this linked list delete:\nvoid del(Node *head, int v) {\n  Node *c=head;\n  while(c && c->data!=v) c=c->next;\n  free(c);\n}', answer:'Need to track prev node: prev->next=c->next before free. Also need Node **head for head deletion.' },
  { id:'ch10', type:'trace', prompt:'What is sizeof(S)?\nstruct S { char a; int b; };', answer:'8 bytes (1 + 3 padding + 4)' },
];

// ── Motivational Messages ──
export const MESSAGES = [
  "Every C pointer you master is one less segfault in your future.",
  "You are building real embedded skills — keep going!",
  "One more card closer to acing DIT633.",
  "malloc your success, don't let it leak away.",
  "Consistency beats cramming — you're doing it right.",
  "Your brain is the best compiler. Keep training it.",
  "Remember: even Linus Torvalds had to learn C once.",
  "Bit by bit, you're packing knowledge into your brain.",
  "The exam is just another ISR — you'll handle it.",
  "free(doubt); malloc(confidence);",
  "You've already come so far — check your progress!",
  "Each flashcard reviewed strengthens a neural pathway.",
  "Pointers point to success when you practice daily.",
  "Stay volatile — never let the compiler optimize away your motivation!",
  "The stack of knowledge you're building won't overflow.",
];

// ── Convenience re-exports for dynamic import consumers ──
export const { topics, flashcards, quizQuestions } = DATA;
