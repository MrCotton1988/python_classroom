import React from "react";
import "./style.css";

export default function App() {
  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}
import { useState, useEffect, useRef } from "react";

// ─── SEMESTER STRUCTURE ───────────────────────────────────────────────────────
// Unit 1: Python Fundamentals (Weeks 1-4, Lessons 1-8)
// Unit 2: Turtle Graphics     (Weeks 5-7, Lessons 9-14)
// Unit 3: Functions & Logic   (Weeks 8-10, Lessons 15-20)
// Unit 4: Pygame Basics       (Weeks 11-13, Lessons 21-26)
// Unit 5: Final Project       (Weeks 14-16, Lessons 27-30)
// Assessments: 4 Unit Quizzes + 2 Midterms + 1 Final Exam

const UNITS = [
  {
    id: 1, title: "Python Fundamentals", weeks: "1–4", color: "#FF6B6B", accent: "#FF8E53",
    icon: "🐍", lessonRange: [1, 8], description: "Variables, data types, input/output, conditionals, and loops"
  },
  {
    id: 2, title: "Turtle Graphics", weeks: "5–7", color: "#4ECDC4", accent: "#2EAF9F",
    icon: "🐢", lessonRange: [9, 14], description: "Drawing shapes, functions, loops, and creative coding"
  },
  {
    id: 3, title: "Functions & Logic", weeks: "8–10", color: "#A8E6CF", accent: "#3D9970",
    icon: "🧩", lessonRange: [15, 20], description: "Defining functions, parameters, return values, and lists"
  },
  {
    id: 4, title: "Pygame Basics", weeks: "11–13", color: "#C9B1FF", accent: "#7C5CBF",
    icon: "🎮", lessonRange: [21, 26], description: "Game loop, events, collision, scoring, and complete games"
  },
  {
    id: 5, title: "Final Project", weeks: "14–16", color: "#FFD93D", accent: "#F4A022",
    icon: "🚀", lessonRange: [27, 30], description: "Design, build, and present an original Python project"
  },
];

const LESSONS = [
  // ── UNIT 1 ──
  { id:1, unit:1, week:1, title:"Welcome to Python", subtitle:"Your First Program", color:"#FF6B6B", icon:"👋", teacherMin:20, studentMin:25,
    objectives:["Understand what programming is","Open Python IDLE or VS Code","Write and run print() statements","Understand basic syntax errors"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'Who has ever given directions to someone who got lost?' Explain: a program is just very precise directions for a computer. Show a broken program on screen and ask what's wrong."},
      {phase:"Introduction (5 min)", content:"Python is a programming language. A program is a list of instructions. print() is our first command — it shows text on screen. Case and punctuation matter!"},
      {phase:"Live Coding (10 min)", content:"Type this live. Deliberately make typos and show error messages — errors are NORMAL and part of programming.",
       code:`# My very first Python program!
print("Hello, World!")
print("My name is...")
print("I am learning Python")

# Print math results too!
print(2 + 3)
print(10 * 5)
print("2 + 2 =", 2 + 2)`},
    ],
    exercises:[
      {title:"Exercise 1: About Me", diff:"⭐ Starter", time:"8 min", inst:"Write a program that prints your name, age, and favorite hobby on separate lines.",
       code:`# About Me Program
print("Name: ")      # Change this!
print("Age: ")       # Change this!
print("Hobby: ")     # Change this!`, hint:"Each print() call goes on its own line. Put your text inside the quotes."},
      {title:"Exercise 2: Math Machine", diff:"⭐⭐ Challenge", time:"10 min", inst:"Print the results of 5 different math operations. Try +, -, *, /, and ** (power).",
       code:`print("Addition:", 10 + 5)
print("Subtraction:", )    # Fill in!
print("Multiplication:", ) # Fill in!
print("Division:", )       # Fill in!
print("Power:", 2 ** 8)    # 2 to the 8th power`, hint:"Division uses / and floor division uses //. Try 17 / 3 vs 17 // 3!"},
      {title:"Exercise 3: ASCII Art", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Use print() to draw a picture using text characters. Try a rocket, house, or your initials!",
       code:`# ASCII Art - draw anything!
print("   *   ")
print("  ***  ")
print(" ***** ")
print("   |   ")
print("   |   ")`, hint:"Use spaces to line things up. Try using #, @, =, or | characters!"},
    ],
    wrapUp:"Ask: 'What does print() do? What happens when you make a typo?' Key message: errors are how computers ask for help — not failures."
  },
  { id:2, unit:1, week:1, title:"Variables", subtitle:"Storing Information", color:"#FF6B6B", icon:"📦", teacherMin:20, studentMin:25,
    objectives:["Create variables with =","Understand strings, integers, and floats","Use variables in print statements","Change variable values"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Show two versions: one with hardcoded name printed 5 times, one with a name variable. Change ONE line and ALL five prints update. Ask: which would you rather edit?"},
      {phase:"Variables (5 min)", content:"A variable is a named box that stores a value. The = sign means 'store this value'. Variables can hold text (strings), whole numbers (integers), or decimals (floats)."},
      {phase:"Live Coding (10 min)", content:"Build a 'Mad Libs' style program together.",
       code:`# Variables store information
name = "Alex"          # String (text)
age = 14               # Integer (whole number)
height = 5.6           # Float (decimal)
is_student = True      # Boolean (True/False)

# Use variables in prints
print("Name:", name)
print("Age:", age)
print(name, "is", age, "years old and", height, "feet tall")

# Change a variable
age = age + 1
print("Next year:", name, "will be", age)`},
    ],
    exercises:[
      {title:"Exercise 1: My Profile", diff:"⭐ Starter", time:"8 min", inst:"Create 4 variables about yourself and print a profile card.",
       code:`name = "Your Name"
grade = 9
favorite_color = "blue"
gpa = 3.5

print("=== STUDENT PROFILE ===")
print("Name:", name)
# Print the rest!`, hint:"Use the variable name (without quotes) inside print() to show its value."},
      {title:"Exercise 2: The Receipt", diff:"⭐⭐ Challenge", time:"10 min", inst:"Create variables for 3 items with prices. Calculate and print a total.",
       code:`item1 = "Pizza"
price1 = 8.99
item2 = "Soda"
price2 = 1.50
item3 = "Cookie"
price3 = 2.25

total = price1 + price2 + price3
print("=== RECEIPT ===")
# Print each item and its price
# Print the total`, hint:"You can combine text and numbers: print(item1, '$', price1)"},
      {title:"Exercise 3: Swap Values", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Try to swap two variables so a=10, b=20 becomes a=20, b=10. You'll need a third 'temp' variable!",
       code:`a = 10
b = 20
print("Before:", a, b)

# Swap them using a temp variable
temp = a
# finish the swap...

print("After:", a, b)  # Should print: After: 20 10`, hint:"temp = a, a = b, b = temp — three steps to swap!"},
    ],
    wrapUp:"Quick quiz: 'What type is 3.14? What type is True? What type is \"hello\"?' Review the 4 basic types."
  },
  { id:3, unit:1, week:2, title:"User Input", subtitle:"Making Programs Interactive", color:"#FF6B6B", icon:"⌨️", teacherMin:20, studentMin:25,
    objectives:["Use input() to get user input","Understand that input() returns a string","Convert strings to numbers with int() and float()","Build an interactive program"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Run a pre-made name greeter: 'Enter your name:' → 'Hello [name]! Welcome to Python!' Let a few students try it. Ask: 'How do we get input from the user?'"},
      {phase:"input() Function (5 min)", content:"input() pauses the program and waits for the user to type something. It ALWAYS returns a string. To do math, you must convert with int() or float()."},
      {phase:"Live Coding (10 min)", content:"Build an age calculator together.",
       code:`# Getting input from the user
name = input("What is your name? ")
print("Hello,", name, "!")

# input() returns a STRING — must convert for math
age_str = input("How old are you? ")
age = int(age_str)          # Convert to integer
birth_year = 2025 - age
print(name, "was born around", birth_year)

# Shortcut: convert right away
height = float(input("Height in feet? "))
print("Height in inches:", height * 12)`},
    ],
    exercises:[
      {title:"Exercise 1: Greeter", diff:"⭐ Starter", time:"8 min", inst:"Ask for the user's name and favorite color. Print a personalized greeting using both.",
       code:`name = input("Enter your name: ")
color = input("Favorite color: ")
# Print a greeting that uses both variables!`, hint:"Try: print('Hello', name + '! Your favorite color', color, 'is a great choice!')"},
      {title:"Exercise 2: Area Calculator", diff:"⭐⭐ Challenge", time:"10 min", inst:"Ask for the length and width of a room (in feet). Calculate and print the area and perimeter.",
       code:`length = float(input("Room length (feet): "))
width  = float(input("Room width (feet): "))

area = length * width
perimeter = # calculate this!

print("Area:", area, "sq ft")
print("Perimeter:", perimeter, "ft")`, hint:"Perimeter = 2 * (length + width). Don't forget to use float() so decimals work!"},
      {title:"Exercise 3: Temperature Converter", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Ask for a Fahrenheit temperature. Convert to Celsius using the formula: C = (F - 32) × 5/9",
       code:`f = float(input("Enter temperature in °F: "))
c = (f - 32) * 5 / 9
print(f, "°F =", round(c, 1), "°C")`, hint:"round(number, 1) rounds to 1 decimal place. Try: 32°F = 0°C, 212°F = 100°C to check!"},
    ],
    wrapUp:"Common mistake review: show what happens when you try int('hello') — ValueError. Emphasize: always validate what users type in real programs."
  },
  { id:4, unit:1, week:2, title:"Conditionals", subtitle:"Making Decisions", color:"#FF6B6B", icon:"🔀", teacherMin:20, studentMin:25,
    objectives:["Use if, elif, and else statements","Write comparison operators (==, !=, <, >, <=, >=)","Use and / or / not","Build a branching program"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Act out a conditional: 'IF it is raining THEN bring umbrella ELSE wear sunglasses.' Ask students to give real-life if/else examples. Then map that to code."},
      {phase:"Conditionals (5 min)", content:"if checks a condition. elif means 'else if — check this next'. else is the fallback. Indentation (4 spaces) is REQUIRED — Python uses it to know what's inside the if."},
      {phase:"Live Coding (10 min)", content:"Build a grade classifier together.",
       code:`score = int(input("Enter your test score: "))

if score >= 90:
    print("Grade: A - Excellent!")
elif score >= 80:
    print("Grade: B - Good job!")
elif score >= 70:
    print("Grade: C - Passing")
elif score >= 60:
    print("Grade: D - Needs improvement")
else:
    print("Grade: F - Please see the teacher")

# Boolean operators
if score >= 90 and score <= 100:
    print("You made the honor roll!")`},
    ],
    exercises:[
      {title:"Exercise 1: Old Enough?", diff:"⭐ Starter", time:"8 min", inst:"Ask for the user's age. Print whether they can drive (16+), vote (18+), or rent a car (25+).",
       code:`age = int(input("How old are you? "))

if age >= 25:
    print("You can drive, vote, and rent a car!")
elif age >= 18:
    # What can they do?
elif age >= 16:
    # What can they do?
else:
    print("Keep studying!")`, hint:"Work from largest to smallest: check 25 first, then 18, then 16."},
      {title:"Exercise 2: Rock Paper Scissors", diff:"⭐⭐ Challenge", time:"10 min", inst:"Ask the user and a 'computer' (hardcode 'rock' for now) for their choice. Print who wins.",
       code:`player = input("Rock, paper, or scissors? ").lower()
computer = "rock"  # hardcoded for now

print("Computer chose:", computer)

if player == computer:
    print("Tie!")
elif player == "rock" and computer == "scissors":
    print("You win! Rock beats scissors!")
elif player == "paper" and computer == "rock":
    # finish all the cases...
    pass`, hint:"There are 9 possible combinations (3×3). List them all! Use and to combine conditions."},
      {title:"Exercise 3: Password Checker", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Ask for a password. Check: is it at least 8 characters? Does it contain a number? Give a strength rating.",
       code:`password = input("Create a password: ")

has_length = len(password) >= 8
has_number = any(char.isdigit() for char in password)
has_upper  = any(char.isupper() for char in password)

if has_length and has_number and has_upper:
    print("Strong password!")
elif has_length and has_number:
    print("Medium - add a capital letter")
elif has_length:
    # ...
else:
    print("Too short!")`, hint:"len(password) gives you the length. any() returns True if ANY item in a sequence is True."},
    ],
    wrapUp:"Whiteboard challenge: draw a flowchart of the grade classifier. Match each diamond (decision) to an if/elif/else. Reinforce: code follows the same logic as flowcharts."
  },
  { id:5, unit:1, week:3, title:"For Loops", subtitle:"Repeating with Purpose", color:"#FF6B6B", icon:"🔁", teacherMin:20, studentMin:25,
    objectives:["Use for loops with range()","Iterate over a list","Use the loop variable","Combine loops and conditionals"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Count down from 10 manually vs. show a 3-line loop that does it. Ask: 'Why type 10 lines when 3 do the job?'"},
      {phase:"For Loops (5 min)", content:"range(10) generates 0-9. range(1,11) generates 1-10. range(0,10,2) counts by 2. The loop variable (i, n, etc.) holds the current number each time through."},
      {phase:"Live Coding (10 min)", content:"Build a multiplication table and FizzBuzz.",
       code:`# Count up
for i in range(1, 6):
    print(i, "* 3 =", i * 3)

# Loop through a list
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print("I like", fruit)

# FizzBuzz (classic!)
for n in range(1, 21):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)`},
    ],
    exercises:[
      {title:"Exercise 1: Times Tables", diff:"⭐ Starter", time:"8 min", inst:"Ask the user for a number. Print the full multiplication table for that number (1×n through 10×n).",
       code:`n = int(input("Which times table? "))
for i in range(1, 11):
    print(i, "x", n, "=", i * n)`, hint:"Already done! Run it and try modifying: print the table in reverse (range(10, 0, -1))"},
      {title:"Exercise 2: Sum Calculator", diff:"⭐⭐ Challenge", time:"10 min", inst:"Ask how many numbers to add. Then loop that many times, asking for a number each iteration. Print the running total and final sum.",
       code:`count = int(input("How many numbers to add? "))
total = 0

for i in range(count):
    num = float(input(f"Enter number {i+1}: "))
    total = total + num  # accumulate!
    print("Running total:", total)

print("Final sum:", total)
print("Average:", total / count)`, hint:"Initialize total = 0 before the loop. Each pass, add the new number to total."},
      {title:"Exercise 3: Pattern Printer", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Print a triangle pattern using nested loops. The first row has 1 star, second has 2, etc.",
       code:`rows = int(input("How many rows? "))

for i in range(1, rows + 1):
    # Print i stars on this row
    print("*" * i)

# Bonus: try an upside-down triangle
# Bonus: try a centered diamond!`, hint:"'*' * 3 prints '***'. For a diamond you need two loops: one going up, one going down."},
    ],
    wrapUp:"Show the 'accumulator pattern': total = 0, then total += x each loop. This pattern shows up in almost every real program — scoring, averaging, searching."
  },
  { id:6, unit:1, week:3, title:"While Loops", subtitle:"Loop Until It's Done", color:"#FF6B6B", icon:"⏳", teacherMin:20, studentMin:25,
    objectives:["Use while loops for unknown repetitions","Understand infinite loops and break","Build a number guessing game","Compare for vs while"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'If I say keep rolling a die until you get a 6 — how many times do you roll?' You don't know in advance. That's a while loop. For loops are for KNOWN counts. While loops are for UNKNOWN."},
      {phase:"While Loops (5 min)", content:"while condition: keeps going as long as the condition is True. You MUST change something that will eventually make it False — or you get an infinite loop!"},
      {phase:"Live Coding (10 min)", content:"Build the guessing game step by step.",
       code:`import random

secret = random.randint(1, 100)
guesses = 0

print("I'm thinking of a number 1-100!")

while True:
    guess = int(input("Your guess: "))
    guesses += 1

    if guess < secret:
        print("Too low! Try higher.")
    elif guess > secret:
        print("Too high! Try lower.")
    else:
        print(f"Correct! You got it in {guesses} guesses!")
        break  # Exit the loop!`},
    ],
    exercises:[
      {title:"Exercise 1: Input Validator", diff:"⭐ Starter", time:"8 min", inst:"Keep asking for a number between 1-10 until the user enters a valid one. Then say 'Great choice!'",
       code:`number = 0
while number < 1 or number > 10:
    number = int(input("Enter a number 1-10: "))
    if number < 1 or number > 10:
        print("Invalid! Try again.")

print("Great choice:", number)`, hint:"The loop keeps running while the number is invalid. Once valid, the condition becomes False and the loop stops."},
      {title:"Exercise 2: ATM Simulator", diff:"⭐⭐ Challenge", time:"10 min", inst:"Start with $100. Show a menu: 1=Check balance, 2=Deposit, 3=Withdraw, 4=Exit. Loop until user chooses 4.",
       code:`balance = 100.0
running = True

while running:
    print("\n=== ATM MENU ===")
    print("1. Check Balance")
    print("2. Deposit")
    print("3. Withdraw")
    print("4. Exit")
    choice = input("Choose: ")

    if choice == "1":
        print(f"Balance: \${balance:.2f}")
    elif choice == "2":
        amount = float(input("Deposit amount: $"))
        balance += amount
    elif choice == "3":
        # Handle withdrawal - check if enough funds!
        pass
    elif choice == "4":
        running = False
        print("Goodbye!")`, hint:"For withdrawals, check if amount <= balance before subtracting. If not, print 'Insufficient funds!'"},
      {title:"Exercise 3: Password Lock", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Set a secret password. Give the user 3 attempts. If they get it, print 'Access granted'. If they use all 3, print 'Locked out!'",
       code:`SECRET = "python123"
attempts = 0
MAX_ATTEMPTS = 3

while attempts < MAX_ATTEMPTS:
    pw = input("Enter password: ")
    attempts += 1

    if pw == SECRET:
        print("Access granted!")
        break
    else:
        remaining = MAX_ATTEMPTS - attempts
        if remaining > 0:
            print(f"Wrong! {remaining} attempts left.")
else:
    print("Locked out! Too many failed attempts.")`, hint:"The 'else' on a while loop runs only if the loop finished WITHOUT a break — perfect for 'ran out of attempts'!"},
    ],
    wrapUp:"Draw on board: for loop = 'I know how many times' (counting), while loop = 'keep going until something happens' (guessing game, menus, validation)."
  },
  { id:7, unit:1, week:4, title:"Lists", subtitle:"Collections of Data", color:"#FF6B6B", icon:"📋", teacherMin:20, studentMin:25,
    objectives:["Create and access lists","Use len(), append(), remove()","Loop through a list","Use list indexing and slicing"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'If I need to store 30 student names, do I make 30 variables?' Show what that looks like — horrible. Then show a list. Problem solved."},
      {phase:"Lists (5 min)", content:"A list stores multiple values in order. Items have index positions starting at 0. Access items with list[index]. Negative indexes count from the end."},
      {phase:"Live Coding (10 min)", content:"Build a class roster manager.",
       code:`# Creating lists
grades = [95, 87, 72, 88, 91]
names  = ["Alice", "Bob", "Carlos", "Diana"]

# Accessing items (index starts at 0!)
print(grades[0])    # First item: 95
print(names[-1])    # Last item: Diana

# Modifying lists
grades.append(79)         # Add to end
names.insert(0, "Zara")   # Insert at position
grades.remove(72)         # Remove by value

# Useful functions
print("Count:", len(grades))
print("Max:", max(grades))
print("Average:", sum(grades) / len(grades))

# Loop through
for name in names:
    print("Hello,", name)`},
    ],
    exercises:[
      {title:"Exercise 1: Grocery List", diff:"⭐ Starter", time:"8 min", inst:"Create a grocery list. Let the user add 3 items with input(). Print the final list with numbered items.",
       code:`groceries = ["milk", "eggs"]

for i in range(3):
    item = input(f"Add item {i+1}: ")
    groceries.append(item)

print("\nYour list:")
for i, item in enumerate(groceries):
    print(f"{i+1}. {item}")`, hint:"enumerate() gives you both the index AND the item. enumerate(['a','b']) → (0,'a'), (1,'b')"},
      {title:"Exercise 2: Grade Analyzer", diff:"⭐⭐ Challenge", time:"10 min", inst:"Store 5 test scores in a list. Print the average, highest, lowest, and count of grades above 80.",
       code:`scores = [78, 92, 65, 88, 74]

average = sum(scores) / len(scores)
highest = max(scores)
lowest  = min(scores)

above_80 = 0
for score in scores:
    if score > 80:
        above_80 += 1

print(f"Average: {average:.1f}")
print("Highest:", highest)
print("Lowest:", lowest)
print("Above 80:", above_80, "students")`, hint:"You can also use: above_80 = len([s for s in scores if s > 80]) — a list comprehension!"},
      {title:"Exercise 3: List Sorter", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Ask the user to enter 5 numbers. Sort them yourself using a simple bubble sort (don't use sorted()!).",
       code:`numbers = []
for i in range(5):
    n = int(input(f"Number {i+1}: "))
    numbers.append(n)

# Bubble sort - swap adjacent items if out of order
for i in range(len(numbers)):
    for j in range(len(numbers) - 1):
        if numbers[j] > numbers[j+1]:
            numbers[j], numbers[j+1] = numbers[j+1], numbers[j]

print("Sorted:", numbers)`, hint:"Swap two items in one line: a, b = b, a. The inner loop compares neighbors, outer loop repeats until fully sorted."},
    ],
    wrapUp:"Visualize memory on the board: draw a list as boxes with index numbers. Show how index 0 is always the 'first box'. Ask: 'Why does Python start at 0 instead of 1?'"
  },
  { id:8, unit:1, week:4, title:"Strings Deep Dive", subtitle:"Text Processing Power", color:"#FF6B6B", icon:"✍️", teacherMin:20, studentMin:25,
    objectives:["Use string methods: upper, lower, strip, split, replace","Format strings with f-strings","Slice strings with [start:end]","Build a text processing program"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Show an example: user types '  HELLO  ' with spaces and caps. How do you clean it up? Strings have built-in tools — methods — that do this in one line."},
      {phase:"String Methods (5 min)", content:"Methods are functions attached to objects. String.method() transforms the string. They don't change the original — they return a NEW string."},
      {phase:"Live Coding (10 min)", content:"Build a name normalizer and word counter.",
       code:`# String methods
text = "  Hello, World!  "
print(text.upper())           # HELLO, WORLD!
print(text.lower())           # hello, world!
print(text.strip())           # removes spaces
print(text.replace("World", "Python"))

# f-strings (formatted strings) - VERY useful
name = "Alex"
score = 95.7
print(f"Student {name} scored {score:.1f}%")

# Slicing [start:end]
word = "Python"
print(word[0:3])   # Pyt
print(word[2:])    # thon
print(word[::-1])  # nohtyP (reversed!)

# Split into list
sentence = "the quick brown fox"
words = sentence.split()   # Split on spaces
print(len(words), "words") # 4 words`},
    ],
    exercises:[
      {title:"Exercise 1: Name Formatter", diff:"⭐ Starter", time:"8 min", inst:"Ask for first and last name. Print them in 3 formats: all caps, all lower, Title Case.",
       code:`first = input("First name: ")
last  = input("Last name: ")

print("ALL CAPS:", (first + " " + last).upper())
print("all lower:", f"{first} {last}".lower())
print("Title Case:", first.title(), last.title())
print("Last, First:", f"{last}, {first}")`, hint:"f'{first} {last}' is the same as first + ' ' + last — use whichever is clearer to you."},
      {title:"Exercise 2: Word Counter", diff:"⭐⭐ Challenge", time:"10 min", inst:"Ask the user to enter a sentence. Count: total words, total characters (no spaces), how many times the word 'the' appears.",
       code:`sentence = input("Enter a sentence: ")
words = sentence.split()
chars_no_spaces = sentence.replace(" ", "")

word_count = len(words)
char_count = len(chars_no_spaces)
the_count  = sentence.lower().count("the")

print(f"Words: {word_count}")
print(f"Characters (no spaces): {char_count}")
print(f"'the' appears: {the_count} time(s)")`, hint:".count('the') counts how many times a substring appears. Use .lower() first so 'The' and 'the' both count!"},
      {title:"Exercise 3: Caesar Cipher", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Encode a message by shifting each letter by 3 positions (a→d, b→e...). Use ord() and chr() to work with character codes.",
       code:`message = input("Enter message to encode: ").lower()
shift = 3
encoded = ""

for char in message:
    if char.isalpha():
        shifted = (ord(char) - ord('a') + shift) % 26
        encoded += chr(shifted + ord('a'))
    else:
        encoded += char

print("Encoded:", encoded)`, hint:"ord('a') = 97. (ord(char) - 97 + shift) % 26 keeps it within 0-25. Then add 97 back and convert with chr()."},
    ],
    wrapUp:"Review f-strings: write f'Hello {name}' on board. Ask: 'What are the advantages over using + to join strings?' (cleaner, handles numbers automatically)"
  },
  // ── UNIT 2 ──
  { id:9, unit:2, week:5, title:"Turtle Basics", subtitle:"Drawing with Code", color:"#4ECDC4", icon:"🐢", teacherMin:20, studentMin:25,
    objectives:["Import turtle and create a turtle","Use forward, backward, left, right","Understand the coordinate system","Set pen color and size"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Open turtle on projector. Live-draw a star in 10 lines. Ask: 'What do you think each line does?' Let them guess before revealing."},
      {phase:"Turtle Intro (5 min)", content:"Turtle is like an Etch-a-Sketch. The turtle lives at (0,0) — center of screen. Positive Y is up (unlike Pygame). forward/backward move it, left/right rotate it."},
      {phase:"Live Coding (10 min)", content:"Draw progressively more complex shapes.",
       code:`import turtle

t = turtle.Turtle()
t.shape("turtle")
t.speed(3)
t.pensize(2)
t.color("blue")

# Square
for i in range(4):
    t.forward(100)
    t.left(90)

# Move without drawing
t.penup()
t.goto(150, 0)
t.pendown()

# Circle
t.color("red")
t.circle(50)

turtle.done()`},
    ],
    exercises:[
      {title:"Exercise 1: Shape Explorer", diff:"⭐ Starter", time:"8 min", inst:"Draw a triangle (120° turns), a pentagon (72° turns), and a hexagon (60° turns) side by side.",
       code:`import turtle
t = turtle.Turtle()
t.speed(5)

# Triangle
t.color("red")
for i in range(3):
    t.forward(80)
    t.left(120)

t.penup(); t.goto(120, 0); t.pendown()

# Pentagon (360/5 = 72 degrees)
t.color("blue")
for i in range(5):
    t.forward(60)
    t.left(72)

turtle.done()`, hint:"For any regular polygon: turn angle = 360 / number_of_sides"},
      {title:"Exercise 2: Colorful Star", diff:"⭐⭐ Challenge", time:"10 min", inst:"Draw a 5-pointed star where each point is a different color. A star uses 144° turns.",
       code:`import turtle
t = turtle.Turtle()
t.speed(5)
t.pensize(3)

colors = ["red", "orange", "gold", "green", "blue"]
for i in range(5):
    t.color(colors[i])
    t.forward(150)
    t.right(144)  # Key angle for a star!

turtle.done()`, hint:"A 5-point star: go forward, turn right 144°, repeat 5 times. You end up back where you started!"},
      {title:"Exercise 3: Spiral Galaxy", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Make a colorful spiral that grows outward. Change color every 20 steps using a color list.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)
t.bgcolor = "black"
colors = ["red","orange","yellow","lime","cyan","violet"]

for i in range(200):
    t.color(colors[i % len(colors)])
    t.forward(i * 0.5)
    t.left(59)

turtle.done()`, hint:"i % len(colors) cycles through the color list endlessly. Try changing 59 to 91, 121, or 137 for different shapes!"},
    ],
    wrapUp:"Ask: 'Turtle coordinates — which direction is positive X? Positive Y?' Draw axes on board. Key: (0,0) is center, up is positive Y (opposite of most screen graphics)."
  },
  { id:10, unit:2, week:5, title:"Turtle Loops & Patterns", subtitle:"Repetition = Art", color:"#4ECDC4", icon:"🎨", teacherMin:20, studentMin:25,
    objectives:["Create geometric patterns using nested loops","Change colors inside loops","Use penup/pendown for positioning","Create a repeating tile pattern"],
    teacherScript:[
      {phase:"Review (3 min)", content:"Quick demo: draw a square with a loop in 4 lines. Challenge: 'How do we draw 10 squares rotated around a center?' Build anticipation."},
      {phase:"Nested Loops (7 min)", content:"A loop inside a loop. The outer loop repeats everything, including the inner loop. Good for patterns: outer = how many shapes, inner = drawing each shape."},
      {phase:"Live Coding (10 min)", content:"Build a rotating square mandala.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)

colors = ["#FF6B6B","#4ECDC4","#FFD93D","#A8E6CF","#C9B1FF"]

# Draw 36 squares, each rotated 10 degrees
for i in range(36):
    t.color(colors[i % len(colors)])
    t.pensize(1.5)
    # Inner loop: draw one square
    for j in range(4):
        t.forward(100)
        t.left(90)
    # Rotate before next square
    t.left(10)

turtle.done()`},
    ],
    exercises:[
      {title:"Exercise 1: Flower", diff:"⭐ Starter", time:"8 min", inst:"Draw a flower with 12 petals. Each petal is a circle arc. After each petal, rotate 30 degrees.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)

for i in range(12):
    t.color("pink")
    t.circle(50, 60)   # 60 degree arc
    t.left(30)

turtle.done()`, hint:"circle(radius, extent) draws an arc. extent=360 is a full circle, extent=180 is a semicircle."},
      {title:"Exercise 2: Grid of Shapes", diff:"⭐⭐ Challenge", time:"10 min", inst:"Draw a 4×4 grid of small colored squares using nested loops (outer=rows, inner=columns).",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)
colors = ["red","blue","green","orange"]
size = 40
gap = 60

for row in range(4):
    for col in range(4):
        # Move to position
        t.penup()
        t.goto(col * gap - 90, row * gap - 90)
        t.pendown()
        # Draw filled square
        t.fillcolor(colors[(row + col) % 4])
        t.begin_fill()
        for _ in range(4):
            t.forward(size)
            t.left(90)
        t.end_fill()

turtle.done()`, hint:"t.begin_fill() and t.end_fill() fill the shape with t.fillcolor(). Use goto() to position before drawing each square."},
      {title:"Exercise 3: Custom Mandala", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Create your own mandala design. Use at least 3 different shape types and a gradient-like color progression.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)

# Your mandala here! Ideas:
# - Rotating triangles
# - Circles at different sizes
# - Alternating shapes
# Try: change the number of repetitions, shape size, and turn angle

for i in range(24):
    t.color(f"#{hex(100 + i*6)[2:]}50{hex(200 - i*5)[2:]}")  # shifting color
    for _ in range(3):
        t.forward(80 + i*2)
        t.left(120)
    t.left(15)

turtle.done()`, hint:"Hex colors like '#ff5050' use 0-9 and a-f. Try building colors mathematically or just pick a list of 5+ colors and cycle through them."},
    ],
    wrapUp:"Gallery time: everyone draws their pattern, then screen-shares or walks around to see others. Vote on most creative, most symmetric, most colorful."
  },
  { id:11, unit:2, week:6, title:"Turtle Functions", subtitle:"Reusable Drawing Tools", color:"#4ECDC4", icon:"🧰", teacherMin:20, studentMin:25,
    objectives:["Write functions that use the turtle","Pass parameters for size, color, position","Build a shape library","Compose a scene from function calls"],
    teacherScript:[
      {phase:"Review & Hook (5 min)", content:"Show last lesson's mandala code. Ask: 'If I want to draw the same mandala in 3 different places and sizes, what would I have to do?' (Copy-paste = bad). Functions solve this."},
      {phase:"Turtle Functions (5 min)", content:"Functions wrap turtle commands into a reusable named block. Parameters let you customize each call — same function, different size, color, or position."},
      {phase:"Live Coding (10 min)", content:"Build a scene with function library.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)

def polygon(sides, size, color):
    t.color(color)
    for _ in range(sides):
        t.forward(size)
        t.left(360 / sides)

def draw_tree(x, y, height):
    t.penup(); t.goto(x, y); t.pendown()
    t.color("saddlebrown"); t.pensize(4)
    t.setheading(90)        # Point up
    t.forward(height * 0.4) # Trunk
    t.color("forestgreen"); t.pensize(1)
    polygon(3, height * 0.6, "forestgreen")

def draw_sun(x, y):
    t.penup(); t.goto(x, y); t.pendown()
    t.color("gold")
    t.circle(40)
    for _ in range(8):
        t.pensize(3)
        t.forward(20)
        t.backward(20)
        t.left(45)

draw_sun(-200, 150)
draw_tree(-100, -100, 120)
draw_tree(50, -100, 80)
draw_tree(180, -100, 150)
turtle.done()`},
    ],
    exercises:[
      {title:"Exercise 1: Shape Library", diff:"⭐ Starter", time:"8 min", inst:"Write three functions: draw_circle(x,y,r,color), draw_square(x,y,size,color), and draw_triangle(x,y,size,color). Call each at least twice.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)

def draw_circle(x, y, r, color):
    t.penup(); t.goto(x, y); t.pendown()
    t.color(color)
    t.circle(r)

def draw_square(x, y, size, color):
    t.penup(); t.goto(x, y); t.pendown()
    t.color(color)
    for _ in range(4):
        t.forward(size)
        t.left(90)

# Write draw_triangle() yourself!

draw_circle(0, 0, 50, "red")
draw_circle(120, 0, 30, "blue")
draw_square(-150, 0, 60, "green")`, hint:"draw_triangle uses left(120) for the turns. Use t.penup(); t.goto(x, y); t.pendown() at the start of every position function."},
      {title:"Exercise 2: City Skyline", diff:"⭐⭐ Challenge", time:"10 min", inst:"Write a draw_building(x, y, width, height, color) function. Call it 5+ times to build a city skyline.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)
t.bgcolor("navy")

def draw_building(x, y, width, height, color):
    t.penup(); t.goto(x, y); t.pendown()
    t.fillcolor(color)
    t.begin_fill()
    for _ in range(2):
        t.forward(width)
        t.left(90)
        t.forward(height)
        t.left(90)
    t.end_fill()
    # Add windows! (nested loops)
    for row in range(3):
        for col in range(2):
            t.penup()
            t.goto(x + 10 + col*25, y + 15 + row*30)
            t.pendown()
            t.color("yellow")
            t.dot(8)

draw_building(-200, -150, 60, 200, "#334")
draw_building(-120, -150, 80, 150, "#445")
# Add more buildings!
turtle.done()`, hint:"The window dots use nested loops to create a grid. Adjust the offset values (10, 25, 15, 30) to fit your building size."},
      {title:"Exercise 3: Turtle Stamp Art", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Write a function that places turtle stamps in a spiral pattern. Call it multiple times with different shapes and colors.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)

def stamp_spiral(cx, cy, count, spacing, start_angle):
    t.penup()
    t.goto(cx, cy)
    for i in range(count):
        t.shape(["turtle","arrow","circle","square"][i%4])
        t.color(["red","gold","cyan","lime"][i%4])
        t.stamp()
        t.forward(spacing + i * 2)
        t.left(start_angle)

stamp_spiral(0, 0, 30, 20, 137)
turtle.done()`, hint:"137 degrees is the 'golden angle' and creates a sunflower-like spiral. Try 90, 120, or 144 for different patterns!"},
    ],
    wrapUp:"'DRY principle: Don't Repeat Yourself.' Ask: how many lines of code was your city before functions? How many after? Functions are how professional programs are organized."
  },
  { id:12, unit:2, week:6, title:"Turtle Interactivity", subtitle:"Click, Type, Move", color:"#4ECDC4", icon:"🖱️", teacherMin:20, studentMin:25,
    objectives:["Use onkey() to respond to keyboard","Use onclick() for mouse events","Use screen.listen() to enable events","Build an interactive turtle drawing tool"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'Our turtle programs run once and stop. How do we make them interactive — like a real drawing app?' Introduce event-driven programming: code runs in RESPONSE to user actions."},
      {phase:"Events (5 min)", content:"screen.onkey(function, 'key') tells Python: 'When this key is pressed, call this function.' screen.listen() starts listening. The program stays open and waits."},
      {phase:"Live Coding (10 min)", content:"Build a drawing program with keyboard control.",
       code:`import turtle

screen = turtle.Screen()
t = turtle.Turtle()
t.speed(0)
t.pensize(3)

def move_forward(): t.forward(20)
def move_back():    t.backward(20)
def turn_left():    t.left(15)
def turn_right():   t.right(15)
def pen_up():       t.penup()
def pen_down():     t.pendown()
def clear_screen(): t.clear()
def change_color():
    colors = ["red","blue","green","purple","orange"]
    import random
    t.color(random.choice(colors))

screen.onkey(move_forward, "Up")
screen.onkey(move_back,    "Down")
screen.onkey(turn_left,    "Left")
screen.onkey(turn_right,   "Right")
screen.onkey(pen_up,       "u")
screen.onkey(pen_down,     "d")
screen.onkey(clear_screen, "c")
screen.onkey(change_color, "space")
screen.listen()
turtle.done()`},
    ],
    exercises:[
      {title:"Exercise 1: Drawing App", diff:"⭐ Starter", time:"8 min", inst:"Run the teacher's code and explore all the controls. Then add a new key: press 's' to make the turtle draw a square at its current position.",
       code:`# Add to the teacher's code:
def draw_square():
    for _ in range(4):
        t.forward(40)
        t.left(90)

screen.onkey(draw_square, "s")
# Also bind "t" to draw a triangle!`, hint:"Define the function first, then bind it with screen.onkey(). The turtle draws from wherever it currently is."},
      {title:"Exercise 2: Paint by Click", diff:"⭐⭐ Challenge", time:"10 min", inst:"Use screen.onclick() to draw a dot wherever the user clicks. Each click should place a circle. Right-click clears the screen.",
       code:`import turtle
screen = turtle.Screen()
t = turtle.Turtle()
t.hideturtle()
t.speed(0)
t.penup()

colors = ["red","orange","gold","lime","cyan","violet","pink"]
color_idx = [0]

def paint(x, y):
    t.goto(x, y)
    t.color(colors[color_idx[0] % len(colors)])
    t.dot(20)
    color_idx[0] += 1  # Cycle through colors

def clear(x, y):
    t.clear()

screen.onclick(paint, btn=1)   # Left click
screen.onclick(clear, btn=3)   # Right click
screen.listen()
turtle.done()`, hint:"screen.onclick(function, btn=1) fires on left-click. The function receives x,y coordinates of where you clicked!"},
      {title:"Exercise 3: Mini Etch-a-Sketch", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Build a real Etch-a-Sketch: arrow keys draw, 'c' clears, '+'/'-' change pen size, number keys 1-5 change color.",
       code:`import turtle
screen = turtle.Screen()
t = turtle.Turtle()
t.shape("classic")
t.speed(0)
t.pensize(2)
size = [2]

def up():    t.setheading(90);  t.forward(10)
def down():  t.setheading(270); t.forward(10)
def left():  t.setheading(180); t.forward(10)
def right(): t.setheading(0);   t.forward(10)

def bigger():  size[0] = min(20, size[0]+1); t.pensize(size[0])
def smaller(): size[0] = max(1, size[0]-1);  t.pensize(size[0])

screen.onkey(up,      "Up");   screen.onkey(down,    "Down")
screen.onkey(left,    "Left"); screen.onkey(right,   "Right")
screen.onkey(bigger,  "plus"); screen.onkey(smaller, "minus")
screen.onkey(lambda: t.color("red"),    "1")
screen.onkey(lambda: t.color("blue"),   "2")
screen.onkey(lambda: t.color("green"),  "3")
screen.onkey(lambda: t.color("orange"), "4")
screen.onkey(lambda: t.color("purple"), "5")
screen.onkey(t.clear, "c")
screen.listen()
turtle.done()`, hint:"setheading(90) points the turtle up, (0) = right, (180) = left, (270) = down. This way each key always moves in a fixed direction!"},
    ],
    wrapUp:"Introduce the concept of event-driven programming: 'Most apps you use — phone, games, web — work this way. Code runs in response to events (clicks, key presses, timer ticks)."
  },
  { id:13, unit:2, week:7, title:"Turtle Project Work", subtitle:"Build Your Art Generator", color:"#4ECDC4", icon:"🎭", teacherMin:10, studentMin:35,
    objectives:["Apply all Turtle concepts to an original project","Practice debugging","Create a presentation-ready program","Write comments to explain your code"],
    teacherScript:[
      {phase:"Gallery & Planning (10 min)", content:"Show 3 inspiration examples (fractal tree, spirograph, interactive game). Give each student a planning sheet: What will you make? What functions do you need? Sketch it on paper first."},
    ],
    exercises:[
      {title:"Project A: Fractal Tree", diff:"⭐⭐ Recommended", time:"35 min", inst:"Draw a tree that branches recursively — each branch splits into two smaller branches. Use a recursive function.",
       code:`import turtle
t = turtle.Turtle()
t.speed(0)
t.left(90)  # Point upward

def draw_tree(branch_len, angle, color_val):
    if branch_len < 5:
        return  # Base case - stop recursing
    
    green = max(0, min(255, color_val))
    t.color(0, green/255, 0)
    t.pensize(max(1, branch_len / 15))
    t.forward(branch_len)
    
    t.left(angle)
    draw_tree(branch_len * 0.7, angle, color_val - 20)
    
    t.right(angle * 2)
    draw_tree(branch_len * 0.7, angle, color_val - 20)
    
    t.left(angle)
    t.backward(branch_len)

t.penup(); t.goto(0, -200); t.pendown()
draw_tree(100, 25, 200)
turtle.done()`, hint:"Recursion: a function that calls ITSELF with smaller values. The 'base case' (if branch_len < 5: return) stops it from going forever."},
      {title:"Project B: Spirograph", diff:"⭐⭐ Recommended", time:"35 min", inst:"Simulate a Spirograph toy! A small circle rolls around the inside of a bigger circle, tracing a pattern.",
       code:`import turtle, math
t = turtle.Turtle()
t.speed(0)
screen = turtle.Screen()

R = 150   # Big circle radius
r = 50    # Small circle radius  
d = 60    # Pen distance from center of small circle

t.penup()
t.goto(R - r + d, 0)
t.pendown()

colors = ["red","orange","gold","lime","cyan","violet"]
steps = 3000

for i in range(steps):
    t.color(colors[i % len(colors)])
    angle = i * 2 * math.pi / 100
    x = (R-r)*math.cos(angle) + d*math.cos((R-r)/r*angle)
    y = (R-r)*math.sin(angle) - d*math.sin((R-r)/r*angle)
    t.goto(x, y)

turtle.done()`, hint:"Try different R, r, and d values! R=150,r=100,d=60 makes a different pattern than R=150,r=50,d=80. Each combination is unique!"},
      {title:"Project C: Free Build", diff:"⭐⭐⭐ Advanced", time:"35 min", inst:"Design any interactive turtle program. Requirements: at least 3 functions, keyboard/mouse interaction, comments on every function.",
       code:`# FREE BUILD TEMPLATE
# Your name: ___________
# Project title: ___________
# Description: ___________

import turtle
screen = turtle.Screen()
t = turtle.Turtle()

# ---- YOUR FUNCTIONS ----
# def my_function(params):
#     """Describe what this function does"""
#     pass

# ---- MAIN PROGRAM ----
# Set up event handlers and start the program

screen.listen()
turtle.done()`, hint:"Start simple! Get one feature working perfectly, then add more. It's better to have a small polished program than a broken complex one."},
    ],
    wrapUp:"Pair share: show your partner your program. They must ask ONE question and give ONE compliment. This is peer code review — a real professional practice."
  },
  { id:14, unit:2, week:7, title:"Turtle Showcase", subtitle:"Present Your Work", color:"#4ECDC4", icon:"🏆", teacherMin:10, studentMin:35,
    objectives:["Present a working program to the class","Explain code in plain English","Give and receive constructive feedback","Reflect on the learning process"],
    teacherScript:[
      {phase:"Presentation Setup (10 min)", content:"Set expectations: each student gets 2-3 minutes. Must show: the program running, explain one function, name one thing they'd improve. Audience: give a specific compliment and one suggestion."},
    ],
    exercises:[
      {title:"Presentation Checklist", diff:"⭐ Required", time:"35 min", inst:"Every student presents. Complete the checklist: program runs without errors, has at least 3 functions, has comments, you can explain each part.",
       code:`# PRESENTATION CHECKLIST
# Before you present, verify:

# ✅ My program runs without errors
# ✅ I have at least 3 functions with def
# ✅ Each function has a comment explaining it
# ✅ I used at least one loop
# ✅ I used at least one conditional (if/else)
# ✅ I can explain what every line does
# ✅ I know what I would add with more time

# During presentation, say:
# 1. "My program does..."
# 2. "The most interesting part is..."  
# 3. "I learned..."`, hint:"Practice explaining your code OUT LOUD before the class. If you can't explain it, you don't understand it yet — and that's okay! Ask for help."},
    ],
    wrapUp:"After all presentations: 'What was the coolest thing you saw someone else make?' Take a class vote on categories: most creative, most complex, most fun to use."
  },
  // ── UNIT 3 ──
  { id:15, unit:3, week:8, title:"Functions Deep Dive", subtitle:"Parameters, Returns & Scope", color:"#A8E6CF", icon:"⚙️", teacherMin:20, studentMin:25,
    objectives:["Understand parameters vs arguments","Use return values","Understand local vs global scope","Write functions that call other functions"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Show: def add(a, b): return a + b. Ask: 'What's a? What's b? Where does the answer go?' Build intuition that functions are like math functions: input → process → output."},
      {phase:"Return Values (5 min)", content:"Functions can send a value BACK with return. The calling code can store that value in a variable. Without return, functions do things but don't send back answers."},
      {phase:"Live Coding (10 min)", content:"Build a calculator with return values.",
       code:`def add(a, b):       return a + b
def subtract(a, b):  return a - b
def multiply(a, b):  return a * b
def divide(a, b):
    if b == 0:
        return "Error: can't divide by zero"
    return a / b

# Using return values
result = add(10, 5)
print("10 + 5 =", result)

# Chaining function calls
print(multiply(add(2, 3), subtract(10, 4)))  # (2+3) * (10-4) = 30

# Scope demo
x = 100  # Global x
def show_x():
    x = 50   # Local x - doesn't affect global!
    print("Inside function:", x)
show_x()
print("Outside function:", x)  # Still 100!`},
    ],
    exercises:[
      {title:"Exercise 1: Math Toolkit", diff:"⭐ Starter", time:"8 min", inst:"Write 5 math functions: area_circle(r), area_rectangle(w,h), hypotenuse(a,b), celsius_to_fahrenheit(c), is_even(n). Test each.",
       code:`import math

def area_circle(r):
    return math.pi * r ** 2

def area_rectangle(w, h):
    return w * h

def hypotenuse(a, b):
    return math.sqrt(a**2 + b**2)  # Pythagorean theorem!

def celsius_to_fahrenheit(c):
    return (c * 9/5) + 32

def is_even(n):
    return n % 2 == 0   # Returns True or False

print(f"Circle area (r=5): {area_circle(5):.2f}")
print("Hypotenuse(3,4):", hypotenuse(3, 4))  # Should be 5.0
print("Is 7 even?", is_even(7))`, hint:"math.sqrt() calculates square roots. math.pi gives you π. import math at the top!"},
      {title:"Exercise 2: Grade Calculator", diff:"⭐⭐ Challenge", time:"10 min", inst:"Write functions: get_letter_grade(score), calculate_average(scores_list), find_highest(scores_list). Build a class grade report.",
       code:`def get_letter_grade(score):
    if score >= 90: return "A"
    elif score >= 80: return "B"
    elif score >= 70: return "C"
    elif score >= 60: return "D"
    else: return "F"

def calculate_average(scores):
    return sum(scores) / len(scores)

def find_highest(scores):
    return max(scores)

# Build a class report
class_scores = [78, 95, 62, 88, 91, 73, 84, 56, 97, 80]

avg = calculate_average(class_scores)
print(f"Class average: {avg:.1f} ({get_letter_grade(avg)})")
print(f"Highest score: {find_highest(class_scores)}")

for i, score in enumerate(class_scores):
    print(f"Student {i+1}: {score} - {get_letter_grade(score)}")`, hint:"You can pass the RESULT of one function as the argument to another: get_letter_grade(calculate_average(scores))"},
      {title:"Exercise 3: Recursive Power", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Write power(base, exp) RECURSIVELY — it should call itself. power(2,3) = 2 * power(2,2) = 2 * 2 * power(2,1) = 8.",
       code:`def power(base, exp):
    if exp == 0:      # Base case: anything^0 = 1
        return 1
    return base * power(base, exp - 1)

print(power(2, 3))   # 8
print(power(5, 4))   # 625
print(power(10, 0))  # 1

# Can you write factorial(n) recursively too?
# factorial(5) = 5 * 4 * 3 * 2 * 1 = 120
def factorial(n):
    pass  # Write this!`, hint:"Recursion needs: 1) a base case that returns without calling itself, 2) a recursive case that calls itself with a SMALLER value."},
    ],
    wrapUp:"'Black box' model: you don't need to know HOW a function works internally — just what it takes in and what it returns. This is called abstraction. It's how all large software is built."
  },
  { id:16, unit:3, week:8, title:"Dictionaries", subtitle:"Key-Value Power", color:"#A8E6CF", icon:"🗂️", teacherMin:20, studentMin:25,
    objectives:["Create and access dictionaries","Add, update, and delete keys","Loop through dict keys and values","Choose between lists and dicts"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'If I have a list of 500 names and want to find \"Carlos\" — how?' (Loop through all 500). If I use a dictionary — instant lookup. Dictionaries trade memory for speed."},
      {phase:"Dictionaries (5 min)", content:"Dictionaries store key:value pairs. Keys are unique labels. Access with dict[key]. Dictionaries are unordered but fast."},
      {phase:"Live Coding (10 min)", content:"Build a contact book.",
       code:`# Create a dictionary
student = {
    "name": "Alice",
    "grade": 10,
    "gpa": 3.8,
    "clubs": ["chess", "robotics"]
}

# Access values
print(student["name"])          # Alice
print(student["clubs"][0])      # chess

# Add / update
student["email"] = "alice@school.edu"
student["gpa"] = 3.9            # Update

# Delete
del student["email"]

# Loop through
for key, value in student.items():
    print(f"{key}: {value}")

# Check if key exists
if "name" in student:
    print("Has a name!")`},
    ],
    exercises:[
      {title:"Exercise 1: Contact Book", diff:"⭐ Starter", time:"8 min", inst:"Create a dictionary of 3 contacts (name as key, phone number as value). Let the user look up a contact by name.",
       code:`contacts = {
    "Alice":   "555-1234",
    "Bob":     "555-5678",
    "Carlos":  "555-9012"
}

name = input("Look up contact: ")
if name in contacts:
    print(f"{name}'s number: {contacts[name]}")
else:
    print("Contact not found!")`, hint:"The 'in' operator checks if a key exists: if 'Alice' in contacts: — no need to loop!"},
      {title:"Exercise 2: Word Frequency", diff:"⭐⭐ Challenge", time:"10 min", inst:"Count how many times each word appears in a sentence. Use a dictionary where word=key, count=value.",
       code:`sentence = input("Enter a sentence: ").lower()
words = sentence.split()
frequency = {}

for word in words:
    if word in frequency:
        frequency[word] += 1
    else:
        frequency[word] = 1

# Print sorted by count
for word, count in sorted(frequency.items(), key=lambda x: x[1], reverse=True):
    print(f"'{word}': {count}")`, hint:"sorted(dict.items(), key=lambda x: x[1], reverse=True) sorts by value (count) from highest to lowest."},
      {title:"Exercise 3: Student Database", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Build a mini database: a dictionary where each key is a student ID, and each value is ANOTHER dictionary with name, grade, scores.",
       code:`students = {
    "S001": {"name":"Alice",   "grade":10, "scores":[92,88,95]},
    "S002": {"name":"Bob",     "grade":11, "scores":[75,82,79]},
    "S003": {"name":"Carlos",  "grade":10, "scores":[88,91,85]},
}

def get_average(student_id):
    scores = students[student_id]["scores"]
    return sum(scores) / len(scores)

def top_student():
    best_id = max(students, key=lambda sid: get_average(sid))
    return students[best_id]["name"]

for sid, info in students.items():
    avg = get_average(sid)
    print(f"{sid} {info['name']}: avg={avg:.1f}")

print("Top student:", top_student())`, hint:"A dict of dicts! Access with students['S001']['name']. The max() with a key function finds the item that maximizes the key function."},
    ],
    wrapUp:"List vs Dict: 'When do you use each?' List = ordered sequence, access by position (grades[0]). Dict = labeled data, access by name (student['gpa']). Most real programs use both."
  },
  { id:17, unit:3, week:9, title:"Error Handling", subtitle:"When Things Go Wrong", color:"#A8E6CF", icon:"🛡️", teacherMin:20, studentMin:25,
    objectives:["Understand types of Python errors","Use try/except blocks","Raise your own exceptions","Write robust programs that don't crash"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Run a program and deliberately cause a crash: int('hello'). Show the scary red traceback. Ask: 'In a real app, would you want this shown to users?' That's why we handle errors gracefully."},
      {phase:"Try/Except (5 min)", content:"try: attempt the risky code. except ErrorType: what to do if it fails. This catches errors before they crash the program. You can have multiple except clauses."},
      {phase:"Live Coding (10 min)", content:"Build a robust calculator.",
       code:`def safe_divide(a, b):
    try:
        result = a / b
        return result
    except ZeroDivisionError:
        return "Error: Cannot divide by zero"
    except TypeError:
        return "Error: Please use numbers"

# Robust input function
def get_integer(prompt):
    while True:
        try:
            return int(input(prompt))
        except ValueError:
            print("That's not a valid number. Try again.")

# File reading with error handling
def read_file(filename):
    try:
        with open(filename, 'r') as f:
            return f.read()
    except FileNotFoundError:
        return f"File '{filename}' not found"

x = get_integer("Enter a number: ")
y = get_integer("Enter another: ")
print(safe_divide(x, y))`},
    ],
    exercises:[
      {title:"Exercise 1: Safe Calculator", diff:"⭐ Starter", time:"8 min", inst:"Build a calculator that handles: division by zero, non-numeric input, and invalid operations. Never crash!",
       code:`def calculate(a, op, b):
    try:
        a, b = float(a), float(b)
        if op == "+": return a + b
        elif op == "-": return a - b
        elif op == "*": return a * b
        elif op == "/":
            if b == 0: return "Can't divide by zero!"
            return a / b
        else:
            return f"Unknown operator: {op}"
    except ValueError:
        return "Invalid number!"

print(calculate("10", "/", "0"))
print(calculate("abc", "+", "5"))
print(calculate("10", "+", "3.5"))`, hint:"The try/except catches ValueError when float('abc') fails. The if b == 0 check catches division by zero before it happens."},
      {title:"Exercise 2: File Reader", diff:"⭐⭐ Challenge", time:"10 min", inst:"Ask the user for a filename. Read and display the file. Handle: file not found, permission error, empty file. Show friendly messages.",
       code:`def read_file_safely(filename):
    try:
        with open(filename, 'r') as f:
            content = f.read()
            if not content:
                return "File is empty!"
            return content
    except FileNotFoundError:
        return f"'{filename}' doesn't exist. Check the filename!"
    except PermissionError:
        return "You don't have permission to read that file."
    except Exception as e:
        return f"Unexpected error: {e}"

filename = input("Enter filename: ")
result = read_file_safely(filename)
print(result)`, hint:"except Exception as e: is a catch-all that captures any error. Use it as a last resort after specific exceptions."},
      {title:"Exercise 3: Custom Exceptions", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Create a BankAccount class. Raise custom exceptions: InsufficientFunds when withdrawing too much, NegativeAmount when depositing negative values.",
       code:`class InsufficientFunds(Exception):
    pass

class NegativeAmount(Exception):
    pass

class BankAccount:
    def __init__(self, balance=0):
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise NegativeAmount("Deposit must be positive!")
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            raise InsufficientFunds(f"Only \${self.balance:.2f} available")
        self.balance -= amount

account = BankAccount(100)
try:
    account.withdraw(150)
except InsufficientFunds as e:
    print("Error:", e)`, hint:"raise ExceptionName('message') throws an error. Custom exceptions inherit from Exception (or more specific built-ins like ValueError)."},
    ],
    wrapUp:"Real-world connection: every 'Sorry, something went wrong' message you've ever seen is an error being caught and shown nicely instead of crashing. Error handling = professional code."
  },
  { id:18, unit:3, week:9, title:"File I/O", subtitle:"Saving and Loading Data", color:"#A8E6CF", icon:"💾", teacherMin:20, studentMin:25,
    objectives:["Read and write text files with open()","Use CSV files for structured data","Save and load game/program state","Understand file paths"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'Our guessing game resets every time you run it. How would you save a high score?' Files! Programs write to files to persist data between runs."},
      {phase:"File Operations (5 min)", content:"open(filename, mode) opens a file. Mode 'r'=read, 'w'=write (overwrites), 'a'=append. The 'with' statement automatically closes the file when done — always use it."},
      {phase:"Live Coding (10 min)", content:"Build a high score tracker.",
       code:`# Writing to a file
def save_score(name, score):
    with open("highscores.txt", "a") as f:
        f.write(f"{name},{score}\n")

# Reading from a file
def load_scores():
    scores = []
    try:
        with open("highscores.txt", "r") as f:
            for line in f:
                parts = line.strip().split(",")
                scores.append({"name": parts[0], "score": int(parts[1])})
    except FileNotFoundError:
        pass  # No file yet - that's okay
    return scores

def show_leaderboard():
    scores = load_scores()
    scores.sort(key=lambda x: x["score"], reverse=True)
    print("=== LEADERBOARD ===")
    for i, entry in enumerate(scores[:5], 1):
        print(f"{i}. {entry['name']}: {entry['score']}")

save_score("Alice", 950)
save_score("Bob",   820)
show_leaderboard()`},
    ],
    exercises:[
      {title:"Exercise 1: Journal App", diff:"⭐ Starter", time:"8 min", inst:"Build a journal: ask for an entry, save it to 'journal.txt' with today's date. Also allow reading all past entries.",
       code:`from datetime import date

def add_entry():
    entry = input("Journal entry: ")
    today = date.today()
    with open("journal.txt", "a") as f:
        f.write(f"[{today}] {entry}\n")
    print("Saved!")

def read_entries():
    try:
        with open("journal.txt", "r") as f:
            print("\n=== YOUR JOURNAL ===")
            print(f.read())
    except FileNotFoundError:
        print("No entries yet!")

choice = input("(a)dd entry or (r)ead? ")
if choice == "a": add_entry()
elif choice == "r": read_entries()`, hint:"date.today() returns today's date. str(date.today()) gives '2025-09-15'. The 'a' mode appends to the file instead of overwriting."},
      {title:"Exercise 2: CSV Grade Book", diff:"⭐⭐ Challenge", time:"10 min", inst:"Load student data from a CSV file (comma-separated). Calculate and display each student's average. Save updated grades.",
       code:`import csv

def load_gradebook(filename):
    students = []
    try:
        with open(filename, "r") as f:
            reader = csv.DictReader(f)
            for row in reader:
                students.append(row)
    except FileNotFoundError:
        # Create starter file
        with open(filename, "w") as f:
            f.write("name,test1,test2,test3\n")
            f.write("Alice,90,85,92\n")
            f.write("Bob,75,80,78\n")
    return load_gradebook(filename)

students = load_gradebook("grades.csv")
for s in students:
    scores = [int(s["test1"]), int(s["test2"]), int(s["test3"])]
    avg = sum(scores) / len(scores)
    print(f"{s['name']}: avg = {avg:.1f}")`, hint:"csv.DictReader reads each row as a dictionary using the header row as keys. So row['name'] gets the name column."},
      {title:"Exercise 3: Save Game State", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Build a save/load system using JSON for the guessing game: save the secret number, number of guesses, and player name.",
       code:`import json, random

SAVE_FILE = "savegame.json"

def new_game():
    return {"secret": random.randint(1,100), "guesses": 0, "player": input("Name: ")}

def save_game(state):
    with open(SAVE_FILE, "w") as f:
        json.dump(state, f)
    print("Game saved!")

def load_game():
    try:
        with open(SAVE_FILE, "r") as f:
            return json.load(f)
    except FileNotFoundError:
        return None

state = load_game()
if not state:
    state = new_game()
    print(f"New game for {state['player']}!")
else:
    print(f"Welcome back, {state['player']}! ({state['guesses']} guesses so far)")`, hint:"json.dump(data, file) saves Python dicts/lists as JSON. json.load(file) reads them back. JSON is perfect for saving structured game state."},
    ],
    wrapUp:"Discuss persistence: 'Every app you use stores data — games save progress, apps remember settings, websites remember your account. Now you know how to do this too.'"
  },
  { id:19, unit:3, week:10, title:"Intro to Classes", subtitle:"Objects and Blueprints", color:"#A8E6CF", icon:"🏗️", teacherMin:20, studentMin:25,
    objectives:["Understand the concept of objects","Write a class with __init__ and methods","Create instances of a class","Use self to access instance variables"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'If you wanted to track 30 students — each with name, grades, GPA — would you make 30 sets of variables?' Show the problem. A class is a blueprint: define it once, create 30 students easily."},
      {phase:"Classes (5 min)", content:"class = blueprint. instance = a specific object made from the blueprint. __init__ = the constructor, runs when you make a new object. self = the object itself."},
      {phase:"Live Coding (10 min)", content:"Build a Student class step by step.",
       code:`class Student:
    def __init__(self, name, grade):
        self.name = name          # Instance variable
        self.grade = grade
        self.scores = []

    def add_score(self, score):
        self.scores.append(score)

    def get_average(self):
        if not self.scores:
            return 0
        return sum(self.scores) / len(self.scores)

    def __str__(self):            # What to print
        return f"{self.name} (Grade {self.grade}) - Avg: {self.get_average():.1f}"

# Creating instances
alice = Student("Alice", 10)
bob   = Student("Bob",   11)

alice.add_score(92)
alice.add_score(88)
bob.add_score(75)

print(alice)         # Uses __str__
print(bob.name)      # Access attribute
print(alice.get_average())`},
    ],
    exercises:[
      {title:"Exercise 1: Animal Class", diff:"⭐ Starter", time:"8 min", inst:"Create an Animal class with name, species, and age. Add a speak() method that prints a sound based on species. Create 3 animals.",
       code:`class Animal:
    def __init__(self, name, species, age):
        self.name = name
        self.species = species
        self.age = age

    def speak(self):
        sounds = {"dog": "Woof!", "cat": "Meow!", "bird": "Tweet!"}
        sound = sounds.get(self.species, "...")
        print(f"{self.name} says {sound}")

    def __str__(self):
        return f"{self.name} the {self.species} (age {self.age})"

dog = Animal("Rex", "dog", 3)
cat = Animal("Luna", "cat", 2)
bird = Animal("Tweety", "bird", 1)

for animal in [dog, cat, bird]:
    print(animal)
    animal.speak()`, hint:".get(key, default) returns the value if key exists, or the default if not. So 'bird' → 'Tweet!', 'fish' → '...'"},
      {title:"Exercise 2: Bank Account", diff:"⭐⭐ Challenge", time:"10 min", inst:"Build a BankAccount class: balance, deposit(), withdraw(), get_balance(), transaction history as a list.",
       code:`class BankAccount:
    def __init__(self, owner, initial_balance=0):
        self.owner = owner
        self.balance = initial_balance
        self.history = []

    def deposit(self, amount):
        self.balance += amount
        self.history.append(f"Deposit: +\${amount:.2f}")

    def withdraw(self, amount):
        if amount > self.balance:
            print("Insufficient funds!")
            return False
        self.balance -= amount
        self.history.append(f"Withdrawal: -\${amount:.2f}")
        return True

    def print_statement(self):
        print(f"\n=== {self.owner}'s Account ===")
        for transaction in self.history:
            print(" ", transaction)
        print(f"  Balance: \${self.balance:.2f}")

acct = BankAccount("Alice", 500)
acct.deposit(200)
acct.withdraw(75)
acct.withdraw(1000)   # Should fail!
acct.print_statement()`, hint:"Return True/False from withdraw() so callers know if it succeeded. This is a common pattern for methods that might fail."},
      {title:"Exercise 3: Card Game", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Build Card and Deck classes. Card has suit and value. Deck has 52 cards, shuffle(), deal() methods. Deal a 5-card hand and print it.",
       code:`import random

class Card:
    def __init__(self, suit, value):
        self.suit = suit
        self.value = value

    def __str__(self):
        return f"{self.value} of {self.suit}"

class Deck:
    SUITS  = ["♠ Spades","♥ Hearts","♦ Diamonds","♣ Clubs"]
    VALUES = ["2","3","4","5","6","7","8","9","10","J","Q","K","A"]

    def __init__(self):
        self.cards = [Card(s, v) for s in self.SUITS for v in self.VALUES]

    def shuffle(self):
        random.shuffle(self.cards)

    def deal(self, count=1):
        hand = self.cards[:count]
        self.cards = self.cards[count:]
        return hand

deck = Deck()
deck.shuffle()
hand = deck.deal(5)
print("Your hand:")
for card in hand:
    print(" ", card)
print(f"Remaining: {len(deck.cards)} cards")`, hint:"List comprehension [Card(s,v) for s in SUITS for v in VALUES] creates all 52 cards in one line — it's a nested loop!"},
    ],
    wrapUp:"OOP vocabulary on the board: class, instance, method, attribute, constructor (__init__), self. 'Almost every Python program you'll ever write in industry uses classes.'"
  },
  { id:20, unit:3, week:10, title:"Unit 3 Review & Mini Project", subtitle:"Functions, Lists, Files, Classes", color:"#A8E6CF", icon:"📚", teacherMin:15, studentMin:30,
    objectives:["Review all Unit 3 concepts","Apply classes to a meaningful project","Prepare for Unit 3 Test","Debug and document your code"],
    teacherScript:[
      {phase:"Review (15 min)", content:"Speed round: 5 questions on functions, 5 on lists/dicts, 5 on classes. Students answer on whiteboards. Review any missed concepts. Preview the Unit 3 test format."},
    ],
    exercises:[
      {title:"Mini Project: Class Roster System", diff:"⭐⭐ Required", time:"30 min", inst:"Build a complete class roster: Student class, Roster class that holds a list of students, save/load from CSV, calculate class statistics.",
       code:`import csv

class Student:
    def __init__(self, name, scores):
        self.name = name
        self.scores = [float(s) for s in scores]

    def average(self):
        return sum(self.scores) / len(self.scores) if self.scores else 0

    def grade(self):
        avg = self.average()
        if avg >= 90: return "A"
        elif avg >= 80: return "B"
        elif avg >= 70: return "C"
        elif avg >= 60: return "D"
        return "F"

class Roster:
    def __init__(self):
        self.students = []

    def add(self, student):
        self.students.append(student)

    def class_average(self):
        if not self.students: return 0
        return sum(s.average() for s in self.students) / len(self.students)

    def top_student(self):
        return max(self.students, key=lambda s: s.average())

    def print_report(self):
        print("NAME".ljust(15), "AVERAGE", "GRADE")
        print("-" * 30)
        for s in sorted(self.students, key=lambda s: s.average(), reverse=True):
            print(s.name.ljust(15), f"{s.average():.1f}".ljust(8), s.grade())
        print(f"\nClass average: {self.class_average():.1f}")
        print(f"Top student: {self.top_student().name}")

roster = Roster()
roster.add(Student("Alice",  [92,88,95,90]))
roster.add(Student("Bob",    [75,80,78,82]))
roster.add(Student("Carlos", [88,91,85,93]))
roster.print_report()`, hint:"sum(s.average() for s in self.students) is a generator expression — it's like a loop in one line. max() with a key= function finds the maximum based on a custom rule."},
    ],
    wrapUp:"Preview Unit 3 test: 'You'll write 3 functions from scratch, one class, and debug a broken program. 45 minutes total. Your mini project is good practice — study it!'"
  },
  // ── UNIT 4 ──
  { id:21, unit:4, week:11, title:"Pygame Setup & Game Loop", subtitle:"Your First Real Game Window", color:"#C9B1FF", icon:"🎮", teacherMin:20, studentMin:25,
    objectives:["Install and import pygame","Create a game window with a title","Run a stable game loop at 60 FPS","Draw rectangles and circles with pygame.draw"],
    teacherScript:[
      {phase:"Hype Hook (5 min)", content:"Show a 30-second clip of a student-made Pygame game (or demo one live). 'By the end of this unit, YOU will build something like this.' Pygame is professional — real games ship with it."},
      {phase:"Game Loop (5 min)", content:"Every game runs in an infinite loop: check events → update state → draw everything → repeat 60× per second. This is called the game loop. Without it, the window would flash and disappear."},
      {phase:"Live Coding (10 min)", content:"Build from scratch: window → background → shapes → movement.",
       code:`import pygame
pygame.init()

# Create window
WIDTH, HEIGHT = 700, 500
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("My Pygame App")
clock = pygame.time.Clock()

# Colors (RGB tuples)
BG       = (15, 15, 30)
WHITE    = (255, 255, 255)
RED      = (220, 60, 60)
TEAL     = (60, 200, 180)
YELLOW   = (255, 210, 0)

x, y = WIDTH//2, HEIGHT//2

running = True
while running:
    # 1. EVENTS
    for event in pygame.event.get():
        if event.type == pygame.QUIT:
            running = False

    # 2. UPDATE
    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT]:  x -= 4
    if keys[pygame.K_RIGHT]: x += 4
    if keys[pygame.K_UP]:    y -= 4
    if keys[pygame.K_DOWN]:  y += 4
    x = max(25, min(WIDTH-25, x))    # Boundaries
    y = max(25, min(HEIGHT-25, y))

    # 3. DRAW
    screen.fill(BG)
    pygame.draw.rect(screen, TEAL, (50, 50, 200, 30))        # Rectangle
    pygame.draw.circle(screen, RED, (x, y), 25)               # Player
    pygame.draw.line(screen, WHITE, (0, HEIGHT-60), (WIDTH, HEIGHT-60), 2)
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`},
    ],
    exercises:[
      {title:"Exercise 1: Customize the Window", diff:"⭐ Starter", time:"8 min", inst:"Change background color, window size, player shape, player color. Add a second shape (a rectangle) that stays still.",
       code:`# Start from the teacher's code and modify:
# 1. Change WIDTH,HEIGHT to 800x600
# 2. Change the background color to something dark
# 3. Make the player a rectangle instead of circle: 
#    pygame.draw.rect(screen, COLOR, (x-20, y-20, 40, 40))
# 4. Add a stationary "target" rectangle in the middle`, hint:"pygame.draw.rect(screen, color, (x, y, width, height)) draws a rectangle. The x,y is the TOP-LEFT corner, not center!"},
      {title:"Exercise 2: Bouncing Ball", diff:"⭐⭐ Challenge", time:"10 min", inst:"Add velocity to the ball (dx, dy variables). Each frame, move by velocity. When hitting a wall, reverse the velocity direction.",
       code:`import pygame
pygame.init()
screen = pygame.display.set_mode((600, 400))
clock = pygame.time.Clock()

NAVY = (10, 10, 40)
ORANGE = (255, 150, 0)

bx, by = 300, 200  # Ball position
dx, dy = 4, 3      # Ball velocity (change per frame)
radius = 20

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False

    # Move ball
    bx += dx
    by += dy

    # Bounce off walls
    if bx <= radius or bx >= 600 - radius:
        dx = -dx  # Reverse horizontal direction!
    if by <= radius or by >= 400 - radius:
        dy = -dy  # Reverse vertical direction!

    screen.fill(NAVY)
    pygame.draw.circle(screen, ORANGE, (bx, by), radius)
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`, hint:"When the ball hits a wall, flip the sign of the velocity: dx = -dx reverses horizontal movement. The ball 'reflects' like light off a mirror."},
      {title:"Exercise 3: Two Players", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Add a second player! Player 1 uses WASD keys, Player 2 uses arrow keys. Draw them in different colors. Add a 'tag' mechanic: if they overlap, that player's score increases.",
       code:`import pygame
pygame.init()
screen = pygame.display.set_mode((700, 500))
clock = pygame.time.Clock()

p1 = [150, 250]; p2 = [550, 250]
score1, score2 = 0, 0
font = pygame.font.Font(None, 36)

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False

    keys = pygame.key.get_pressed()
    if keys[pygame.K_w]: p1[1] -= 5
    if keys[pygame.K_s]: p1[1] += 5
    if keys[pygame.K_a]: p1[0] -= 5
    if keys[pygame.K_d]: p1[0] += 5
    if keys[pygame.K_UP]:    p2[1] -= 5
    if keys[pygame.K_DOWN]:  p2[1] += 5
    if keys[pygame.K_LEFT]:  p2[0] -= 5
    if keys[pygame.K_RIGHT]: p2[0] += 5

    # Collision check
    dist = ((p1[0]-p2[0])**2 + (p1[1]-p2[1])**2) ** 0.5
    if dist < 50:
        score1 += 1

    screen.fill((10,10,30))
    pygame.draw.circle(screen, (100,200,255), p1, 25)
    pygame.draw.circle(screen, (255,100,100), p2, 25)
    screen.blit(font.render(f"P1: {score1}", True, (100,200,255)), (20,20))
    screen.blit(font.render(f"P2: {score2}", True, (255,100,100)), (600,20))
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`, hint:"Real distance = sqrt((x2-x1)² + (y2-y1)²). Two circles of radius 25 overlap when distance < 50 (25+25)."},
    ],
    wrapUp:"Recap the 3 sections of every Pygame game loop: Events (input), Update (logic), Draw (output). Write these on the board. Every game ever made follows this pattern."
  },
  { id:22, unit:4, week:11, title:"Sprites & Images", subtitle:"Real Game Graphics", color:"#C9B1FF", icon:"🖼️", teacherMin:20, studentMin:25,
    objectives:["Load and display images with pygame","Use pygame.Rect for positioning","Understand blitting images","Rotate and scale sprites"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'Real games use images, not circles. How do we show a spaceship instead of a plain rectangle?' Load an image live and show it. Then show how Rect makes positioning easy."},
      {phase:"Images & Rects (5 min)", content:"pygame.image.load() loads an image. screen.blit(image, position) draws it. Rect is a rectangle object with x,y,width,height AND helper attributes like centerx, right, colliderect."},
      {phase:"Live Coding (10 min)", content:"Load and move a sprite with collision.",
       code:`import pygame
pygame.init()
screen = pygame.display.set_mode((700, 500))
clock = pygame.time.Clock()

# If no image file, create a colored surface
player_surf = pygame.Surface((50, 50))
player_surf.fill((80, 160, 255))
pygame.draw.polygon(player_surf, (200,240,255), [(25,0),(0,50),(50,50)])

player_rect = player_surf.get_rect(center=(350, 400))

# Enemy
enemy_surf = pygame.Surface((40, 40))
enemy_surf.fill((220, 60, 60))
enemy_rect = enemy_surf.get_rect(center=(350, 100))

NAVY = (10, 12, 30)
running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False

    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT]:  player_rect.x -= 5
    if keys[pygame.K_RIGHT]: player_rect.x += 5
    player_rect.clamp_ip(screen.get_rect())  # Keep on screen!

    # Collision detection using Rects!
    if player_rect.colliderect(enemy_rect):
        enemy_surf.fill((255,255,0))   # Turn yellow on hit
    else:
        enemy_surf.fill((220, 60, 60))

    screen.fill(NAVY)
    screen.blit(enemy_surf,  enemy_rect)
    screen.blit(player_surf, player_rect)
    pygame.display.flip()
    clock.tick(60)`},
    ],
    exercises:[
      {title:"Exercise 1: Moving Sprite", diff:"⭐ Starter", time:"8 min", inst:"Modify the teacher's code: add left/right movement, keep the player on screen, and make the enemy move side to side automatically.",
       code:`# Add to the teacher's code:
# 1. The enemy moves side-to-side automatically
#    enemy_dx = 3  (before loop)
#    enemy_rect.x += enemy_dx  (in update section)
#    if enemy_rect.right > 700 or enemy_rect.left < 0:
#        enemy_dx = -enemy_dx  (bounce!)

# 2. When player hits enemy, print "HIT!" once
hit = False
# if collides and not hit: print("HIT!"); hit = True`, hint:"Use a boolean flag 'hit' so you only print once. Reset it to False when the player moves away from the enemy."},
      {title:"Exercise 2: Sprite Group", diff:"⭐⭐ Challenge", time:"10 min", inst:"Use pygame.sprite.Group to manage multiple enemies. All move down from top. If player hits any of them, subtract from health.",
       code:`import pygame, random
pygame.init()
screen = pygame.display.set_mode((700, 500))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 36)

class Enemy(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        self.image = pygame.Surface((35, 35))
        self.image.fill((220, 60, 60))
        self.rect = self.image.get_rect()
        self.rect.x = random.randint(0, 665)
        self.rect.y = -35
        self.speed = random.randint(2, 5)

    def update(self):
        self.rect.y += self.speed
        if self.rect.top > 500:
            self.kill()  # Remove from group

enemies = pygame.sprite.Group()
player_rect = pygame.Rect(325, 430, 50, 50)
health = 3
spawn_timer = 0

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False

    spawn_timer += 1
    if spawn_timer > 45:
        enemies.add(Enemy())
        spawn_timer = 0

    keys = pygame.key.get_pressed()
    if keys[pygame.K_LEFT]:  player_rect.x -= 5
    if keys[pygame.K_RIGHT]: player_rect.x += 5

    enemies.update()
    hits = pygame.sprite.spritecollide(enemies, enemies, False)  # placeholder

    screen.fill((10,10,30))
    enemies.draw(screen)
    pygame.draw.rect(screen, (80,160,255), player_rect)
    screen.blit(font.render(f"Health: {health}", True, (255,255,255)), (20,20))
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`, hint:"pygame.sprite.spritecollide(sprite, group, dokill) checks if a sprite collides with any in the group. Set dokill=True to automatically remove colliding enemies!"},
      {title:"Exercise 3: Animated Sprite", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Create a sprite that animates by cycling through multiple colored frames, simulating a blinking or pulsing effect.",
       code:`import pygame, math
pygame.init()
screen = pygame.display.set_mode((600, 400))
clock = pygame.time.Clock()

class PulsingSprite(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.x, self.y = x, y
        self.tick = 0

    def update(self):
        self.tick += 0.1
        # Pulsing size using sine wave
        size = int(30 + 15 * math.sin(self.tick))
        r = int(128 + 127 * math.sin(self.tick))
        b = int(128 + 127 * math.cos(self.tick))
        self.image = pygame.Surface((size*2, size*2), pygame.SRCALPHA)
        pygame.draw.circle(self.image, (r, 100, b, 220), (size, size), size)
        self.rect = self.image.get_rect(center=(self.x, self.y))

sprites = pygame.sprite.Group()
for i in range(5):
    sprites.add(PulsingSprite(100 + i*100, 200))

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
    sprites.update()
    screen.fill((10,10,30))
    sprites.draw(screen)
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`, hint:"math.sin() oscillates between -1 and +1. Using it for size/color creates smooth pulsing animation. pygame.SRCALPHA enables transparency (alpha channel)."},
    ],
    wrapUp:"Sprite Groups are powerful: group.update() calls update() on ALL sprites. group.draw(screen) draws ALL sprites. group.remove() or sprite.kill() removes one. This scales to hundreds of objects."
  },
  { id:23, unit:4, week:12, title:"Sound & Music", subtitle:"Bringing Games to Life", color:"#C9B1FF", icon:"🔊", teacherMin:20, studentMin:25,
    objectives:["Initialize the pygame mixer","Play sound effects on events","Loop background music","Control volume programmatically"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Play the teacher's game demo WITH sound, then WITHOUT. Ask: 'Which feels more like a game?' Sound is 50% of game feel. Pygame has built-in sound support."},
      {phase:"Mixer (5 min)", content:"pygame.mixer.init() starts the audio system. Sound objects play sound effects. pygame.mixer.music plays background tracks. Both support .play(), .stop(), and volume control."},
      {phase:"Live Coding (10 min)", content:"Generate sound programmatically (no files needed!)",
       code:`import pygame, numpy, math
pygame.init()
pygame.mixer.init(frequency=44100)
screen = pygame.display.set_mode((600,400))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 48)

def make_beep(freq, duration_ms, volume=0.3):
    """Generate a beep sound at given frequency"""
    sample_rate = 44100
    n_samples = int(sample_rate * duration_ms / 1000)
    buf = numpy.zeros((n_samples, 2), dtype=numpy.int16)
    t = numpy.linspace(0, duration_ms/1000, n_samples)
    wave = (volume * 32767 * numpy.sin(2 * math.pi * freq * t)).astype(numpy.int16)
    buf[:, 0] = wave  # Left channel
    buf[:, 1] = wave  # Right channel
    return pygame.sndarray.make_sound(buf)

jump_sound  = make_beep(440, 100)
score_sound = make_beep(880, 150)
hurt_sound  = make_beep(110, 300, 0.5)

score = 0
message = "Press SPACE, J, H keys!"

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_SPACE:
                jump_sound.play(); message = "Jump! ⬆"
            elif event.key == pygame.K_j:
                score += 10; score_sound.play(); message = f"+10 Score!"
            elif event.key == pygame.K_h:
                hurt_sound.play(); message = "Ouch! 😵"

    screen.fill((15,15,40))
    screen.blit(font.render(message, True, (200,200,255)), (150,180))
    screen.blit(font.render(f"Score: {score}", True, (255,200,0)), (240,280))
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`},
    ],
    exercises:[
      {title:"Exercise 1: Sound Board", diff:"⭐ Starter", time:"8 min", inst:"Create a soundboard: press number keys 1-5 to play different tones. Show which key was pressed on screen.",
       code:`import pygame, numpy, math
pygame.init(); pygame.mixer.init(frequency=44100)
screen = pygame.display.set_mode((500,300))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 60)

def beep(freq, ms=200):
    n = int(44100 * ms / 1000)
    t = numpy.linspace(0, ms/1000, n)
    w = (0.3 * 32767 * numpy.sin(2*math.pi*freq*t)).astype(numpy.int16)
    buf = numpy.column_stack([w, w])
    return pygame.sndarray.make_sound(buf)

sounds = {pygame.K_1: beep(261), pygame.K_2: beep(294),
          pygame.K_3: beep(330), pygame.K_4: beep(392), pygame.K_5: beep(523)}
labels = {pygame.K_1:"Do",pygame.K_2:"Re",pygame.K_3:"Mi",pygame.K_4:"Sol",pygame.K_5:"La"}
current = "Press 1-5 !"

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN and event.key in sounds:
            sounds[event.key].play()
            current = labels[event.key]
    screen.fill((20,20,40))
    screen.blit(font.render(current, True, (255,220,100)), (200,130))
    pygame.display.flip(); clock.tick(60)
pygame.quit()`, hint:"The sounds dict maps key codes to Sound objects. Check event.key in sounds to see if a musical key was pressed!"},
      {title:"Exercise 2: Rhythm Game", diff:"⭐⭐ Challenge", time:"10 min", inst:"Show a sequence of colored circles falling from top. Player presses matching key when they reach the bottom line. Hit = +10 points, Miss = -5.",
       code:`import pygame, random, numpy, math
pygame.init(); pygame.mixer.init(44100)
screen = pygame.display.set_mode((600, 500))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 40)

def beep(f, ms=150):
    n = int(44100*ms/1000); t = numpy.linspace(0,ms/1000,n)
    w = (0.3*32767*numpy.sin(2*math.pi*f*t)).astype(numpy.int16)
    return pygame.sndarray.make_sound(numpy.column_stack([w,w]))

LANES = {"a":(100,(255,80,80),beep(261)),"s":(200,(80,255,80),beep(330)),
         "d":(300,(80,120,255),beep(392)),"f":(400,(255,220,0),beep(523))}

notes, score, spawn = [], 0, 0
HIT_Y = 430

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN:
            key = event.unicode.lower()
            if key in LANES:
                x, color, sound = LANES[key]
                hit = False
                for n in notes[:]:
                    if abs(n[0]-x)<30 and abs(n[1]-HIT_Y)<50:
                        notes.remove(n); score+=10; hit=True; break
                sound.play()
                if not hit: score -= 5

    spawn+=1
    if spawn>90: key=random.choice(list(LANES)); notes.append([LANES[key][0],0,LANES[key][1]]); spawn=0
    for n in notes: n[1]+=3
    notes = [n for n in notes if n[1]<520]

    screen.fill((15,15,25))
    pygame.draw.line(screen,(80,80,80),(0,HIT_Y),(600,HIT_Y),3)
    for key,(x,c,_) in LANES.items():
        pygame.draw.circle(screen,(60,60,80),(x,HIT_Y),30)
        screen.blit(font.render(key.upper(),True,(150,150,150)),(x-10,HIT_Y-12))
    for n in notes: pygame.draw.circle(screen,n[2],(n[0],int(n[1])),22)
    screen.blit(font.render(f"Score:{score}",True,(255,255,255)),(20,20))
    pygame.display.flip(); clock.tick(60)
pygame.quit()`, hint:"The hit window is ±50 pixels from HIT_Y. The LANES dict maps key letters to (x_position, color, sound) tuples — one structure to rule them all!"},
      {title:"Exercise 3: Dynamic Music", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Change the background music tempo/pitch based on game state (score high = faster tempo, danger = lower pitch).",
       code:`import pygame, numpy, math
pygame.init(); pygame.mixer.init(44100)
screen = pygame.display.set_mode((600,400))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 48)

def make_beat(bpm, notes=[440,550,660,550]):
    """Generate a looping beat at given BPM"""
    beat_len = int(44100 * 60 / bpm)
    buf = numpy.zeros((beat_len*len(notes), 2), dtype=numpy.int16)
    for i, freq in enumerate(notes):
        t = numpy.linspace(0, 60/bpm, beat_len)
        fade = numpy.exp(-t * 8)  # Quick fade
        wave = (0.2 * 32767 * numpy.sin(2*math.pi*freq*t) * fade).astype(numpy.int16)
        buf[i*beat_len:(i+1)*beat_len, 0] = wave
        buf[i*beat_len:(i+1)*beat_len, 1] = wave
    return pygame.sndarray.make_sound(buf)

score = 0
current_bpm = 120
beat = make_beat(current_bpm)
beat.play(-1)  # -1 = loop forever

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN and event.key == pygame.K_SPACE:
            score += 10
            new_bpm = min(220, 120 + score)
            if abs(new_bpm - current_bpm) > 20:
                beat.stop()
                beat = make_beat(new_bpm)
                beat.play(-1)
                current_bpm = new_bpm

    screen.fill((10+min(score,60),10,30))
    screen.blit(font.render(f"SPACE to score! ({current_bpm} BPM)", True,(200,200,255)),(50,180))
    screen.blit(font.render(f"Score: {score}", True,(255,220,0)),(230,260))
    pygame.display.flip(); clock.tick(60)
pygame.quit()`, hint:"sound.play(-1) loops forever. Call sound.stop() before starting a new one to avoid overlap. The background changes color based on score too — try adding more visual feedback!"},
    ],
    wrapUp:"Adaptive audio (music that changes based on gameplay) is a real game design technique. Ask: 'What games have you played where the music changes based on what's happening?'"
  },
  { id:24, unit:4, week:12, title:"Game States & Menus", subtitle:"Screens, Menus, and Flow", color:"#C9B1FF", icon:"📱", teacherMin:20, studentMin:25,
    objectives:["Implement multiple game states (menu, playing, game over)","Draw UI text and buttons","Navigate between states","Display a proper title screen and game over screen"],
    teacherScript:[
      {phase:"Hook (5 min)", content:"Ask: 'Every game has a title screen, the game itself, a pause screen, and a game over screen. How do we code that?' Introduce state machines: a variable that tracks WHICH screen we're on."},
      {phase:"State Machine (5 min)", content:"A state machine is a variable (like state = 'menu') plus an if/elif chain that runs different code for each state. Transitions happen when conditions are met (start button pressed, player dies, etc.)."},
      {phase:"Live Coding (10 min)", content:"Build a 3-state game: MENU → PLAYING → GAME_OVER → MENU",
       code:`import pygame, random
pygame.init()
screen = pygame.display.set_mode((700, 500))
clock = pygame.time.Clock()
title_font = pygame.font.Font(None, 72)
main_font  = pygame.font.Font(None, 42)
sub_font   = pygame.font.Font(None, 30)

# State: "menu" | "playing" | "game_over"
state = "menu"
px, py = 350, 420
score = 0
stars = []
spawn_timer = 0

def text_centered(font, text, color, y):
    surf = font.render(text, True, color)
    screen.blit(surf, surf.get_rect(centerx=350, y=y))

running = True
while running:
    dt = clock.tick(60)
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN:
            if event.key == pygame.K_SPACE:
                if state == "menu":
                    state = "playing"; score = 0; stars = []; py = 420
                elif state == "game_over":
                    state = "menu"
            if event.key == pygame.K_ESCAPE and state == "playing":
                state = "menu"

    screen.fill((10, 10, 25))

    if state == "menu":
        text_centered(title_font, "STAR CATCHER", (255, 220, 0), 120)
        text_centered(main_font,  "Press SPACE to play", (200, 200, 255), 260)
        text_centered(sub_font,   "Use arrow keys to move", (150, 150, 200), 320)
        text_centered(sub_font,   "Catch the gold stars!", (150, 150, 200), 360)

    elif state == "playing":
        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT]:  px -= 5
        if keys[pygame.K_RIGHT]: px += 5
        px = max(20, min(680, px))

        spawn_timer += 1
        if spawn_timer > 40:
            stars.append([random.randint(20,680), -20, random.choice([(255,200,0),(255,80,80)])])
            spawn_timer = 0

        for s in stars:
            s[1] += 4
            if abs(s[0]-px)<35 and abs(s[1]-py)<35:
                if s[2] == (255,200,0): score += 10
                else: state = "game_over"
                stars.remove(s)
        stars = [s for s in stars if s[1] < 520]

        for s in stars:
            pygame.draw.circle(screen, s[2], (s[0], s[1]), 16)
        pygame.draw.circle(screen, (80,180,255), (px, py), 24)
        text_centered(main_font, f"Score: {score}", (255,255,255), 20)
        text_centered(sub_font, "ESC = menu", (100,100,150), 460)

    elif state == "game_over":
        text_centered(title_font, "GAME OVER", (220,60,60), 140)
        text_centered(main_font,  f"Final Score: {score}", (255,220,0), 250)
        text_centered(sub_font,   "Press SPACE to return to menu", (200,200,255), 330)

    pygame.display.flip()

pygame.quit()`},
    ],
    exercises:[
      {title:"Exercise 1: Add a Pause", diff:"⭐ Starter", time:"8 min", inst:"Add a 4th state: 'paused'. Press P during play to pause. Show a PAUSED overlay. Press P again to resume.",
       code:`# Add to the teacher's complete game:
# 1. Add 'paused' as a possible state
# 2. In the event handler, if P is pressed AND state=='playing': state='paused'
#    If P is pressed AND state=='paused': state='playing'
# 3. Add an elif state == 'paused': section in the draw code
#    Draw a semi-transparent overlay and "PAUSED" text

# Semi-transparent overlay:
# overlay = pygame.Surface((700,500), pygame.SRCALPHA)
# overlay.fill((0,0,0,128))  # Black, 50% transparent
# screen.blit(overlay, (0,0))`, hint:"pygame.SRCALPHA enables transparency. fill((R,G,B,A)) where A=0 is transparent, A=255 is fully opaque. 128 = 50%."},
      {title:"Exercise 2: High Score Screen", diff:"⭐⭐ Challenge", time:"10 min", inst:"Save the top 5 high scores to a file. Show them on the menu screen. Update the file when the player beats a score.",
       code:`import json, os

SCORES_FILE = "highscores.json"

def load_scores():
    if os.path.exists(SCORES_FILE):
        with open(SCORES_FILE) as f:
            return json.load(f)
    return []

def save_score(score):
    scores = load_scores()
    scores.append(score)
    scores.sort(reverse=True)
    with open(SCORES_FILE, "w") as f:
        json.dump(scores[:5], f)  # Keep top 5

# In your game_over state, call save_score(score)
# On the menu, load and display them:
# scores = load_scores()
# for i, s in enumerate(scores):
#     text_centered(sub_font, f"{i+1}. {s}", (200,200,100), 380 + i*30)`, hint:"os.path.exists() checks if a file exists before trying to open it. Always guard file reads this way!"},
      {title:"Exercise 3: Settings Menu", diff:"⭐⭐⭐ Bonus", time:"7 min", inst:"Add a settings state accessible from the menu. Allow toggling: sound on/off, player speed (slow/normal/fast), difficulty (easy/normal/hard).",
       code:`# SETTINGS STATE SKELETON
settings = {
    "sound":      True,
    "speed":      "normal",
    "difficulty": "normal"
}
speed_map = {"slow": 3, "normal": 5, "fast": 8}
diff_map  = {"easy": 30, "normal": 20, "hard": 10}  # spawn interval

# In event handler, if state=="settings":
#   if K_s: toggle settings["sound"]
#   if K_UP/K_DOWN: cycle through speed options
#   if K_ESCAPE: go back to "menu"

# In draw code, elif state=="settings":
#   Show each setting with current value highlighted
#   Tell user which keys to press to change each

# Use settings in game:
#   player speed: speed_map[settings["speed"]]
#   spawn timer:  diff_map[settings["difficulty"]]`, hint:"Store option lists like SPEEDS = ['slow','normal','fast'] and use .index() to find the current one, then % to cycle: SPEEDS[(SPEEDS.index(current)+1) % len(SPEEDS)]"},
    ],
    wrapUp:"Show a diagram of the state machine on the board with arrows between states. 'This is called a Finite State Machine — it's used in game AI, UI design, and many other areas of CS.'"
  },
  { id:25, unit:4, week:13, title:"Complete Game Build", subtitle:"Putting It All Together", color:"#C9B1FF", icon:"⚔️", teacherMin:10, studentMin:35,
    objectives:["Apply all Pygame concepts to one cohesive game","Implement game loop, sprites, sound, states, and scoring","Test and balance gameplay","Document code with comments"],
    teacherScript:[
      {phase:"Design Session (10 min)", content:"Give students the Game Design Document template. They must fill it in BEFORE writing any code: game title, genre, player action, win/lose conditions, 3 features, controls. Walk around and approve plans."},
    ],
    exercises:[
      {title:"Option A: Space Shooter", diff:"⭐⭐ Recommended", time:"35 min", inst:"Player ship moves left/right, shoots bullets (SPACE). Enemies spawn from top and move down. Collision removes enemies (+10) and damages player. 3 lives. Game over when lives = 0.",
       code:`import pygame, random
pygame.init()
screen = pygame.display.set_mode((600, 700))
clock = pygame.time.Clock()
font = pygame.font.Font(None, 36)

# --- Player ---
class Player(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        self.image = pygame.Surface((50,40), pygame.SRCALPHA)
        pygame.draw.polygon(self.image,(80,180,255),[(25,0),(0,40),(50,40)])
        self.rect = self.image.get_rect(centerx=300, bottom=680)
        self.lives = 3
        self.shoot_cooldown = 0

    def update(self):
        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT]:  self.rect.x -= 5
        if keys[pygame.K_RIGHT]: self.rect.x += 5
        self.rect.clamp_ip(screen.get_rect())
        if self.shoot_cooldown > 0: self.shoot_cooldown -= 1

class Bullet(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.image = pygame.Surface((6,16))
        self.image.fill((255,255,0))
        self.rect = self.image.get_rect(centerx=x, bottom=y)
    def update(self): 
        self.rect.y -= 9
        if self.rect.bottom < 0: self.kill()

class Enemy(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        self.image = pygame.Surface((36,30), pygame.SRCALPHA)
        pygame.draw.polygon(self.image,(220,60,80),[(18,30),(0,0),(36,0)])
        self.rect = self.image.get_rect(x=random.randint(0,564), y=-30)
        self.speed = random.randint(2,5)
    def update(self):
        self.rect.y += self.speed
        if self.rect.top > 700: self.kill()

all_sprites = pygame.sprite.Group()
bullets      = pygame.sprite.Group()
enemies      = pygame.sprite.Group()
player = Player()
all_sprites.add(player)
score, spawn_t = 0, 0

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN and event.key == pygame.K_SPACE:
            if player.shoot_cooldown == 0:
                b = Bullet(player.rect.centerx, player.rect.top)
                all_sprites.add(b); bullets.add(b)
                player.shoot_cooldown = 15

    spawn_t += 1
    if spawn_t > 40:
        e = Enemy(); all_sprites.add(e); enemies.add(e); spawn_t = 0

    all_sprites.update()

    # Bullet hits enemy
    hits = pygame.sprite.groupcollide(bullets, enemies, True, True)
    score += len(hits) * 10

    # Enemy hits player
    if pygame.sprite.spritecollide(player, enemies, True):
        player.lives -= 1
        if player.lives <= 0: running = False

    screen.fill((10,10,30))
    all_sprites.draw(screen)
    screen.blit(font.render(f"Score: {score}  Lives: {'♥'*player.lives}", True,(255,255,255)),(20,20))
    pygame.display.flip()
    clock.tick(60)

pygame.quit()`, hint:"groupcollide(group1, group2, dokill1, dokill2) checks ALL pairs. Returns a dict of collisions. len(hits)*10 scores points for each enemy destroyed."},
      {title:"Option B: Platform Runner", diff:"⭐⭐⭐ Advanced", time:"35 min", inst:"Player runs right, platforms scroll left. Jump over gaps. Collect coins. Gravity pulls player down. Fall off = lose a life.",
       code:`import pygame, random
pygame.init()
screen = pygame.display.set_mode((700,450))
clock = pygame.time.Clock()
font = pygame.font.Font(None,36)

GRAVITY = 0.5
FLOOR_Y = 390

player_rect = pygame.Rect(100, 300, 40, 50)
px_vel = 0; py_vel = 0; on_ground = False
score = 0; scroll = 0

platforms = [pygame.Rect(0, FLOOR_Y, 200, 20),
             pygame.Rect(250, FLOOR_Y, 180, 20),
             pygame.Rect(480, FLOOR_Y, 220, 20),
             pygame.Rect(750, FLOOR_Y-80, 120, 20)]
coins = [pygame.Rect(p.x + p.width//2 - 8, p.y-30, 16,16) for p in platforms]

running = True
while running:
    for event in pygame.event.get():
        if event.type == pygame.QUIT: running = False
        if event.type == pygame.KEYDOWN and event.key == pygame.K_SPACE and on_ground:
            py_vel = -13

    keys = pygame.key.get_pressed()
    px_vel = 5 if keys[pygame.K_RIGHT] else (-4 if keys[pygame.K_LEFT] else 0)

    py_vel += GRAVITY
    player_rect.y += int(py_vel)
    player_rect.x += px_vel

    on_ground = False
    for p in platforms:
        if player_rect.colliderect(p) and py_vel > 0:
            player_rect.bottom = p.top
            py_vel = 0; on_ground = True

    # Scroll world
    if player_rect.x > 450:
        scroll_amt = player_rect.x - 450
        player_rect.x = 450
        for p in platforms: p.x -= scroll_amt
        for c in coins:     c.x -= scroll_amt
        scroll += scroll_amt
        # Add new platforms
        if platforms and platforms[-1].x < 1000:
            nx = platforms[-1].x + random.randint(100,220)
            ny = FLOOR_Y - random.randint(0,100)
            platforms.append(pygame.Rect(nx, ny, random.randint(100,200), 20))
            coins.append(pygame.Rect(nx+40, ny-30, 16, 16))
    # Remove off-screen
    platforms = [p for p in platforms if p.right > -50]

    # Collect coins
    for c in coins[:]:
        if player_rect.colliderect(c): coins.remove(c); score += 10

    if player_rect.top > 500: running = False  # Fell off

    screen.fill((30,60,100))
    for p in platforms: pygame.draw.rect(screen,(80,200,80),p)
    for c in coins:     pygame.draw.ellipse(screen,(255,210,0),c)
    pygame.draw.rect(screen,(80,160,255),player_rect)
    screen.blit(font.render(f"Score:{score} Distance:{scroll//10}m",True,(255,255,255)),(10,10))
    pygame.display.flip(); clock.tick(60)
pygame.quit()`, hint:"The scrolling trick: instead of moving the player right, move everything else LEFT when the player would go past center. This creates the illusion of a scrolling world."},
    ],
    wrapUp:"Save everyone's games to a shared folder. Next class is Showcase Day — students will present and play each other's games. Encourage adding a title screen tonight!"
  },
  { id:26, unit:4, week:13, title:"Game Showcase", subtitle:"Play & Present", color:"#C9B1FF", icon:"🎉", teacherMin:10, studentMin:35,
    objectives:["Present a complete Pygame game","Demonstrate game mechanics verbally","Give structured peer feedback","Reflect on the development process"],
    teacherScript:[
      {phase:"Setup & Warm-Up (10 min)", content:"Set up stations (each student's game open). Explain gallery format: 5 minutes at each station, try the game, leave a sticky note with: 1 thing you liked, 1 suggestion. Teacher rotates and takes notes for grade."},
    ],
    exercises:[
      {title:"Presentation & Reflection", diff:"⭐ Required", time:"35 min", inst:"Present your game to the class (2-3 min). Then answer these reflection questions in writing.",
       code:`# GAME SHOWCASE REFLECTION
# Complete these in your notebook or as a comment in your code:

# 1. What does your game do? (2 sentences max)

# 2. What was the HARDEST part to code? How did you solve it?

# 3. What Python concept from class did you use most?

# 4. What would you add if you had 2 more weeks?

# 5. What bug did you spend the most time on?

# 6. Rate your game 1-5 for: fun, polish, difficulty
#    Fun: /5    Polish: /5    Difficulty: /5

# 7. What's one thing you learned from seeing someone else's game?`, hint:"Honest reflection is more valuable than perfect answers. Even 'I'm not sure how my collision detection works' is useful — knowing what you don't know is important!"},
    ],
    wrapUp:"Award 'certificates' (even informal verbal ones): Most Creative, Most Polished, Best Sound, Most Ambitious, Best Tutorial-Worthy Code, Most Fun to Play, etc. Celebrate everyone."
  },
  // ── UNIT 5 ──
  { id:27, unit:5, week:14, title:"Final Project Kickoff", subtitle:"Plan Your Masterpiece", color:"#FFD93D", icon:"🗓️", teacherMin:20, studentMin:25,
    objectives:["Choose and scope a final project","Write a design document","Plan functions and classes needed","Set milestones for 3-week timeline"],
    teacherScript:[
      {phase:"Inspiration (10 min)", content:"Show portfolio examples: a Python text adventure, a Turtle animation suite, a Pygame platformer, a data visualization tool. Emphasize: it doesn't have to be a game. Discuss scope — ambitious but achievable."},
      {phase:"Design Document (10 min)", content:"Walk through each section of the design doc. Students fill it out NOW during class. Must be approved by teacher before any coding begins."},
    ],
    exercises:[
      {title:"Design Document", diff:"⭐ Required", time:"25 min", inst:"Complete the full project design document. This is graded as a planning assignment.",
       code:`# ==========================================
# FINAL PROJECT DESIGN DOCUMENT
# ==========================================
# Student Name: _____________________________
# Project Title: ____________________________
# Project Type: (game / animation / tool / other)
#
# DESCRIPTION (2-3 sentences):
# What does your project do?
# Who would use it / enjoy it?
#
# CORE FEATURES (must implement all 3):
# 1. 
# 2. 
# 3. 
#
# BONUS FEATURES (if time allows):
# 1. 
# 2. 
#
# PYTHON CONCEPTS USED:
# [ ] Variables & data types
# [ ] Loops (for / while)
# [ ] Functions with parameters & return
# [ ] Lists or Dictionaries
# [ ] Classes with methods
# [ ] File I/O (save/load)
# [ ] Error handling (try/except)
# [ ] Turtle graphics
# [ ] Pygame
#
# MILESTONE PLAN:
# Week 1 (by class 28): Core mechanics working
# Week 2 (by class 29): All features complete
# Week 3 (class 30): Polish, test, present
#
# SKETCH (on paper): Draw what your program looks like
# ==========================================`, hint:"Be specific! 'A game where the player shoots enemies' is vague. 'A top-down space shooter where the player has 3 lives, enemies spawn in waves, and there's a high score leaderboard saved to a file' is a real plan."},
    ],
    wrapUp:"Teacher approves or redirects each design doc. Common feedback: 'Scope this down', 'Add one more interaction', 'How will you save data?' Approved projects can start coding tonight."
  },
  { id:28, unit:5, week:14, title:"Final Project: Week 1", subtitle:"Core Mechanics", color:"#FFD93D", icon:"🔧", teacherMin:5, studentMin:40,
    objectives:["Implement the core loop/mechanic of your project","Test basic functionality","Identify and resolve early blockers","Check off Milestone 1"],
    teacherScript:[
      {phase:"Status Check (5 min)", content:"Quick show-of-hands: who has their core mechanic working? Who is stuck? Briefly help stuck students get unstuck — common issues: game loop not running, collision not detecting, functions not communicating."},
    ],
    exercises:[
      {title:"Build Sprint: Core Mechanics", diff:"⭐⭐ Required", time:"40 min", inst:"Focus ONLY on your core mechanic. By end of class: the thing your project does should WORK, even if ugly.",
       code:`# MILESTONE 1 CHECKLIST
# By end of today's class:

# Game projects:
# [ ] Window opens without errors
# [ ] Player can move / interact
# [ ] Core game object (enemy/coin/platform) exists
# [ ] At least one collision is detected

# Tool/Animation projects:
# [ ] Main function runs
# [ ] Core data structure (list/dict/class) is set up
# [ ] At least one feature works end-to-end
# [ ] User can interact with the program

# ALL projects:
# [ ] Code is saved and backed up
# [ ] You can explain what every line does
# [ ] You have at least 3 functions defined

# If you finish early:
# [ ] Add error handling for edge cases
# [ ] Add comments to all functions
# [ ] Start on a bonus feature`, hint:"Don't try to make it perfect yet. Working > Pretty. Get the core running, then layer in polish."},
    ],
    wrapUp:"5-minute exit ticket: each student says ONE thing working and ONE thing they'll tackle next. Catch misconceptions early. Students should commit/save code before leaving."
  },
  { id:29, unit:5, week:15, title:"Final Project: Week 2", subtitle:"Features & Polish", color:"#FFD93D", icon:"✨", teacherMin:5, studentMin:40,
    objectives:["Implement all planned features","Add visual/audio polish","Test thoroughly with different inputs","Prepare for presentation"],
    teacherScript:[
      {phase:"Peer Review (5 min)", content:"Students show their Milestone 1 to a partner. Partner tests it and gives written feedback. Then 35 minutes of focused build time with teacher circulating."},
    ],
    exercises:[
      {title:"Build Sprint: Full Features + Polish", diff:"⭐⭐ Required", time:"40 min", inst:"Complete all features from your design doc. Then add polish: better visuals, sounds, UI, instructions screen.",
       code:`# MILESTONE 2 CHECKLIST
# By end of today's class:

# [ ] ALL core features from design doc are working
# [ ] At least 1 bonus feature implemented

# Polish checklist:
# [ ] Title/instructions screen (what does the player do?)
# [ ] Game over / completion screen
# [ ] Score or progress displayed on screen
# [ ] Colors and layout look intentional (not default)
# [ ] No crashes on normal use

# Code quality:
# [ ] Every function has a comment
# [ ] Variables have descriptive names (not x1, x2, temp)
# [ ] No copy-pasted blocks (use functions instead)
# [ ] Code is organized into sections

# Testing:
# [ ] Tested with someone who hasn't seen it
# [ ] Found and fixed at least 2 bugs
# [ ] Handles edge cases (empty input, 0 score, etc.)`, hint:"The best polish is making the game 'self-explanatory' — someone who's never seen it can figure out what to do in 30 seconds without being told."},
    ],
    wrapUp:"Ask: 'What's the ONE thing you most want to fix or add before presentations?' Write it down. That's tomorrow's priority. Warn: presentations start next class — no major new features!"
  },
  { id:30, unit:5, week:16, title:"Final Showcase & Celebration", subtitle:"Present Your Work to the World", color:"#FFD93D", icon:"🎓", teacherMin:10, studentMin:35,
    objectives:["Deliver a polished presentation","Explain technical decisions","Receive and give constructive feedback","Celebrate a semester of learning"],
    teacherScript:[
      {phase:"Celebration Setup (10 min)", content:"Optional: invite another class, parents, or school staff to attend. Set up a gallery with each student's name displayed. Each student gets 3-4 minutes to present + 2 minutes Q&A."},
    ],
    exercises:[
      {title:"Final Presentation", diff:"⭐ Required", time:"35 min", inst:"Present your final project. Your presentation must cover all checklist items below.",
       code:`# FINAL PRESENTATION CHECKLIST
# You have 3-4 minutes. Cover each point:

# 1. DEMO (1 min)
#    Run your program and show it working
#    Show its most impressive feature first

# 2. EXPLAIN (1 min)  
#    "My project is a ___ that ___"
#    "The user can ___, ___, and ___"

# 3. CODE HIGHLIGHT (1 min)
#    Show ONE piece of code you're proud of
#    Explain what it does in plain English
#    "This function / class / loop does ___"

# 4. REFLECTION (30 sec)
#    One challenge you overcame
#    One thing you'd do differently

# AUDIENCE: while watching others, ask one question!
# Good questions:
#   "How did you handle ___?"
#   "What was the hardest bug to fix?"
#   "What would you add next?"

# GRADING RUBRIC:
# [ ] Program runs without crashing        (20 pts)
# [ ] All core features work               (20 pts)  
# [ ] Code uses classes OR file I/O        (15 pts)
# [ ] Code has functions with parameters   (15 pts)
# [ ] Comments and readable variable names (10 pts)
# [ ] Presentation is clear               (10 pts)
# [ ] Bonus features implemented           (10 pts)`, hint:"Practice once before presenting! Run through it in your head: open → run → explain → show code → reflect. Knowing your flow makes you confident."},
    ],
    wrapUp:"CELEBRATION! 🎉 Final reflection: 'Think back to Lesson 1 when you first typed print(\"Hello World\"). Now you've built a complete interactive program. That's real programming.' Take a class photo with everyone's projects on screen."
  },
];

// ─── ASSESSMENTS ─────────────────────────────────────────────────────────────
const ASSESSMENTS = [
  {
    id: "q1", type: "quiz", title: "Unit 1 Quiz", unit: 1, week: 4,
    duration: 20, points: 50,
    description: "Covers: variables, input/output, conditionals, for/while loops, lists, strings",
    questions: [
      { id:1, q:"What does the input() function always return?", choices:["An integer","A float","A string","A boolean"], answer:2, explain:"input() returns whatever the user types as a STRING, even if they type a number. Use int() or float() to convert." },
      { id:2, q:"What is the output of: print(10 % 3)?", choices:["3","3.33","1","0"], answer:2, explain:"% is the modulo (remainder) operator. 10 ÷ 3 = 3 remainder 1. So 10 % 3 = 1." },
      { id:3, q:"Which correctly checks if x is between 5 and 10 (inclusive)?", choices:["if x > 5 and x < 10:","if 5 <= x <= 10:","if x >= 5 or x <= 10:","if x == 5 to 10:"], answer:1, explain:"Python allows chained comparisons: 5 <= x <= 10 is clean and correct. The 'or' version would be wrong (almost always true)." },
      { id:4, q:"What does range(2, 8, 2) generate?", choices:["2,3,4,5,6,7","2,4,6,8","2,4,6","0,2,4,6,8"], answer:2, explain:"range(start, stop, step): start=2, stop=8 (exclusive), step=2. Generates: 2, 4, 6. Stops before 8." },
      { id:5, q:"How do you add an item to the end of a list called 'my_list'?", choices:["my_list.add(item)","my_list.push(item)","my_list.append(item)","my_list.insert(item)"], answer:2, explain:"list.append(item) adds to the END. insert(index, item) adds at a specific position. add() and push() don't exist for Python lists." },
      { id:6, q:"What is the result of: 'hello'[1:4]?", choices:["hel","ell","ello","hell"], answer:1, explain:"Slicing [1:4] takes indices 1,2,3 (not 4). 'hello'[1]='e', [2]='l', [3]='l' → 'ell'" },
      { id:7, q:"What keyword is used to exit a while loop immediately?", choices:["exit","stop","return","break"], answer:3, explain:"break immediately exits the nearest loop. continue skips to the next iteration. return exits a function." },
      { id:8, q:"What does this print?  x = 5; x = x + 3; print(x)", choices:["5","3","8","x + 3"], answer:2, explain:"x starts at 5. x = x + 3 evaluates the right side first (5+3=8) then stores 8 in x. print(x) shows 8." },
      { id:9, q:"Which f-string correctly formats a price to 2 decimal places?", choices:['f"Price: {price}"', 'f"Price: {price.2f}"', 'f"Price: {price:.2f}"', 'f"Price: round(price,2)"'], answer:2, explain:"Format spec goes after the colon inside braces: {variable:.2f}. .2f means 'float with 2 decimal places'." },
      { id:10, q:"What type is the value True?", choices:["string","integer","boolean","NoneType"], answer:2, explain:"True and False are booleans — Python's bool type. They can be used directly in conditions or stored in variables." },
    ]
  },
  {
    id: "q2", type: "quiz", title: "Unit 2 Quiz", unit: 2, week: 7,
    duration: 20, points: 50,
    description: "Covers: turtle commands, coordinates, loops, functions, interactivity",
    questions: [
      { id:1, q:"In turtle graphics, where is position (0, 0)?", choices:["Top-left corner","Top-right corner","Center of the screen","Bottom-left corner"], answer:2, explain:"Turtle uses math coordinates: (0,0) is the CENTER. Positive Y goes UP (opposite of screen coordinates in Pygame)." },
      { id:2, q:"What does t.penup() do?", choices:["Increases pen thickness","Moves without drawing","Erases the last line","Changes pen color"], answer:1, explain:"penup() lifts the pen so the turtle moves without leaving a trail. pendown() puts it back to draw." },
      { id:3, q:"How many degrees do you turn for each side of a regular hexagon?", choices:["45","60","72","90"], answer:1, explain:"360 ÷ 6 sides = 60 degrees per turn. For any regular polygon: turn = 360 / number_of_sides." },
      { id:4, q:"What does screen.listen() do in turtle?", choices:["Plays a sound","Detects keypresses","Opens microphone","Waits for user input()"], answer:1, explain:"screen.listen() tells turtle to start listening for keyboard and mouse events. Without it, onkey() bindings won't work." },
      { id:5, q:"Which command draws a circle of radius 50 in turtle?", choices:["t.circle(50)","t.draw_circle(50)","t.round(50)","pygame.draw.circle(50)"], answer:0, explain:"t.circle(radius) draws a circle. t.circle(radius, extent) draws an arc. Only the first argument (radius) is required." },
      { id:6, q:"What does 'import turtle' do?", choices:["Creates a turtle immediately","Loads the turtle module","Opens the turtle window","Sets turtle speed to 1"], answer:1, explain:"import loads a module (library) so you can use its features. You still need turtle.Turtle() to create a turtle object." },
      { id:7, q:"How do you set the turtle's fill color to red and fill a shape?", choices:["t.color('red') → t.fill()","t.fillcolor('red') → t.begin_fill()...t.end_fill()","t.set_fill('red', True)","t.pencolor('red') → t.filled()"], answer:1, explain:"t.fillcolor() sets the fill. t.begin_fill() marks the start, draw your shape, then t.end_fill() fills it in." },
      { id:8, q:"What is the turn angle for a 5-pointed star?", choices:["72","108","144","150"], answer:2, explain:"A 5-pointed star uses 144° turns. 36° would be a pentagon. Remember: for a star shape, it's always 144°." },
      { id:9, q:"Which onkey call runs 'my_func' when the UP arrow is pressed?", choices:["screen.onkey('Up', my_func)","screen.onkey(my_func, 'Up')","screen.onkey(my_func, K_UP)","screen.bind('Up', my_func)"], answer:1, explain:"screen.onkey(function, 'key_string'): function first, then the key string. Arrow keys: 'Up','Down','Left','Right'." },
      { id:10, q:"What does t.speed(0) do?", choices:["Stops the turtle","Sets slowest speed","Sets fastest speed","Hides the turtle"], answer:2, explain:"speed(0) is actually the FASTEST setting (no animation). speed(1) is slowest, speed(10) is fast. 0 is special = instant." },
    ]
  },
  {
    id: "midterm1", type: "midterm", title: "Midterm Exam 1", unit: null, week: 9,
    duration: 45, points: 100,
    description: "Covers Units 1 & 2: Python fundamentals, Turtle graphics, functions, loops, data structures",
    questions: [
      { id:1, q:"What is the output of: print(type(3.14))?", choices:["<class 'float'>","<class 'int'>","<class 'double'>","3.14"], answer:0, explain:"3.14 is a float. type() returns the type of an object. The output includes the class notation." },
      { id:2, q:"What does this code print? \nfor i in range(3):\n    print(i*2)", choices:["0 2 4","1 2 3","0 1 2","2 4 6"], answer:0, explain:"range(3) = 0,1,2. Each * 2 = 0,2,4. Each is printed on its own line." },
      { id:3, q:"What is wrong with this code?\ndef greet(name)\n    print('Hello', name)", choices:["Missing colon after def line","'name' should be in quotes","print needs parentheses","Nothing is wrong"], answer:0, explain:"def function_name(params): requires a colon at the end of the def line. The indented body follows." },
      { id:4, q:"What does len([1, 2, 3, 4]) return?", choices:["3","4","[1,2,3,4]","None"], answer:1, explain:"len() returns the number of items. The list has 4 items: 1, 2, 3, 4. Indices go 0-3 but length is 4." },
      { id:5, q:"Which correctly defines a function that returns the square of x?", choices:["def square(x): x*x","def square(x): return x*x","function square(x): return x**2","square = def(x): x**2"], answer:1, explain:"return sends the value back. def and a colon are required. x*x or x**2 both work for squaring." },
      { id:6, q:"What is the output of: 'Python'[::-1]?", choices:["Python","nohtyP","Pyt","tyP"], answer:1, explain:"[::-1] reverses a string (or list). Step -1 means go backwards. 'Python' reversed is 'nohtyP'." },
      { id:7, q:"A turtle draws a square when you loop 4 times: forward(100), left(90). What angle gives a regular octagon?", choices:["45","60","72","90"], answer:0, explain:"360 ÷ 8 sides = 45 degrees. The formula is always: turn_angle = 360 / number_of_sides." },
      { id:8, q:"What does this return? \ndef check(x):\n    if x > 0:\n        return True\n    return False\ncheck(-5)", choices:["True","False","-5","None"], answer:1, explain:"-5 > 0 is False, so the if block is skipped. The function reaches return False and returns False." },
      { id:9, q:"How do you get the number of key-value pairs in a dictionary d?", choices:["d.count()","len(d)","d.size()","count(d)"], answer:1, explain:"len() works on lists, strings, dicts, and most collections. For a dict, it returns the number of key:value pairs." },
      { id:10, q:"What type of error occurs when you try int('hello')?", choices:["SyntaxError","TypeError","ValueError","IndexError"], answer:2, explain:"ValueError occurs when a function gets the right type but an inappropriate value. 'hello' is a string (right type for int()) but can't be converted (wrong value)." },
      { id:11, q:"What does break do inside a while loop?", choices:["Skips to next iteration","Restarts the loop","Exits the loop immediately","Pauses for 1 second"], answer:2, explain:"break exits the loop immediately. continue skips to the next iteration. Neither returns from the function." },
      { id:12, q:"Which creates a dictionary with key 'age' = 16?", choices:["age = {16}","{age: 16}","{'age': 16}","dict(age, 16)"], answer:2, explain:"Dictionaries use curly braces with key:value pairs. String keys go in quotes. {'age': 16} is correct syntax." },
      { id:13, q:"What is the output of: max([3, 1, 4, 1, 5, 9, 2])?", choices:["3","9","5","1"], answer:1, explain:"max() returns the largest value. In [3,1,4,1,5,9,2], the largest is 9." },
      { id:14, q:"What does t.goto(0, 0) do in turtle?", choices:["Creates a new turtle","Moves turtle to center without affecting pen","Resets the turtle program","Sets speed to 0"], answer:1, explain:"goto(x, y) moves the turtle to that coordinate. It DRAWS a line if pendown(), or moves silently if penup()." },
      { id:15, q:"What is printed? \nx = [1,2,3]\nprint(x[1])", choices:["1","2","3","[1,2,3]"], answer:1, explain:"List indices start at 0. x[0]=1, x[1]=2, x[2]=3. So x[1] is 2." },
      { id:16, q:"Which is the correct f-string syntax?", choices:['f"Hello " + name','f"Hello {name}"','f("Hello {name}")','format("Hello", name)'], answer:1, explain:'f-strings start with f before the quote. Variables go in curly braces inside the string: f"Hello {name}".' },
      { id:17, q:"What is 'scope' in programming?", choices:["The size of a variable","Where a variable can be accessed","How fast code runs","The type of a variable"], answer:1, explain:"Scope determines WHERE a variable exists. Local variables only exist inside their function. Global variables exist everywhere." },
      { id:18, q:"What does turtle's t.stamp() do?", choices:["Saves the drawing to a file","Leaves a copy of the turtle shape at current position","Prints the turtle's coordinates","Deletes all stamps"], answer:1, explain:"stamp() leaves an image of the turtle's current shape at its current location, like pressing a rubber stamp." },
      { id:19, q:"What will this print?\nnums = [10, 20, 30]\nfor n in nums:\n    n = n * 2\nprint(nums)", choices:["[20, 40, 60]","[10, 20, 30]","[10, 20, 30, 20, 40, 60]","Error"], answer:1, explain:"In a for loop, n is a COPY of each element. Changing n doesn't change the original list. The list stays [10,20,30]." },
      { id:20, q:"Which is a valid function definition?", choices:["def my func():","def myFunc[]:", "def my_func():", "function my_func():"], answer:2, explain:"Function names can't have spaces (use underscores). Requires parentheses and a colon. Python uses 'def', not 'function'." },
    ]
  },
  {
    id: "q3", type: "quiz", title: "Unit 3 Quiz", unit: 3, week: 10,
    duration: 20, points: 50,
    description: "Covers: functions (return values, scope), lists, dictionaries, error handling, file I/O, basic classes",
    questions: [
      { id:1, q:"What does 'return' do in a function?", choices:["Prints the value","Sends the value back to the caller","Exits the program","Restarts the function"], answer:1, explain:"return sends a value back. The caller can store it in a variable: result = my_function()." },
      { id:2, q:"What does try/except do?", choices:["Tests if code is correct","Catches errors and prevents crashes","Runs code twice","Speeds up execution"], answer:1, explain:"try: runs risky code. except: runs only if an error occurs. This prevents the program from crashing." },
      { id:3, q:"What is __init__ in a class?", choices:["A comment","The constructor that runs when creating an object","A method that destroys the object","A class variable"], answer:1, explain:"__init__ is the constructor. It runs automatically when you create a new instance: obj = MyClass(). self.attribute = value sets instance variables." },
      { id:4, q:"Which opens a file for APPENDING (not overwriting)?", choices:['open(f,"r")','open(f,"w")','open(f,"a")','open(f,"x")'], answer:2, explain:"'a' mode appends: adds to the end without erasing existing content. 'w' overwrites. 'r' reads. 'x' creates new (error if exists)." },
      { id:5, q:"What does self refer to in a class method?", choices:["The class itself","The current instance (object)","The parent class","A global variable"], answer:1, explain:"self refers to the specific object that called the method. self.x accesses THAT object's x attribute." },
      { id:6, q:"How do you check if a key exists in a dictionary?", choices:['"key" == dict',"dict.has('key')","'key' in dict","dict.contains('key')"], answer:2, explain:"The 'in' operator checks for key membership in a dict: 'name' in my_dict returns True if 'name' is a key." },
      { id:7, q:"What does json.dump(data, file) do?", choices:["Reads JSON from file","Writes Python data to file as JSON","Converts data to a string","Prints data as JSON"], answer:1, explain:"json.dump() writes (serializes) Python objects (dicts, lists) to a file in JSON format. json.load() reads it back." },
      { id:8, q:"What error does this raise? int('3.14')", choices:["ValueError","TypeError","SyntaxError","No error"], answer:0, explain:"'3.14' can't be converted directly to int (it's a float string). Use float('3.14') first, then int()." },
      { id:9, q:"What is recursion?", choices:["A loop that counts down","A function that calls itself","A list inside a list","A class that inherits another"], answer:1, explain:"Recursion is when a function calls ITSELF with a smaller input. Needs a base case to stop. Used for trees, fractals, etc." },
      { id:10, q:"Which correctly creates a Student object from: class Student: def __init__(self, name):", choices:["Student.new('Alice')","new Student('Alice')","Student('Alice')","create Student('Alice')"], answer:2, explain:"Call the class name like a function: Student('Alice'). Python automatically calls __init__ and passes 'Alice' as the name argument." },
    ]
  },
  {
    id: "q4", type: "quiz", title: "Unit 4 Quiz", unit: 4, week: 13,
    duration: 20, points: 50,
    description: "Covers: Pygame game loop, drawing, events, sprites, collision, sound, game states",
    questions: [
      { id:1, q:"What are the 3 main parts of a Pygame game loop in order?", choices:["Draw, Update, Events","Events, Draw, Update","Events, Update, Draw","Update, Events, Draw"], answer:2, explain:"Events → Update → Draw. Always in this order: 1) handle input, 2) update positions/logic, 3) draw the current state." },
      { id:2, q:"In Pygame, where is (0, 0)?", choices:["Center of screen","Bottom-left","Top-right","Top-left"], answer:3, explain:"Pygame uses screen coordinates: (0,0) is TOP-LEFT. Y increases downward. This is opposite of turtle!" },
      { id:3, q:"What does clock.tick(60) do?", choices:["Displays a clock on screen","Limits the loop to 60 frames per second","Waits 60 milliseconds","Sets game speed to 60"], answer:1, explain:"clock.tick(60) limits the loop to run at most 60 times per second. Without it, the loop runs as fast as possible (wasting CPU)." },
      { id:4, q:"What does pygame.display.flip() do?", choices:["Rotates the screen 180°","Shows everything drawn this frame","Clears the screen","Saves a screenshot"], answer:1, explain:"flip() updates the display to show everything drawn since the last flip(). Without it, nothing would appear on screen." },
      { id:5, q:"Which RGB color is pure green?", choices:["(255, 0, 0)","(0, 255, 0)","(0, 0, 255)","(255, 255, 0)"], answer:1, explain:"RGB: Red=255,Green=0,Blue=0 → red. Red=0,Green=255,Blue=0 → pure green. Blue=255 → blue. RG=255 → yellow." },
      { id:6, q:"What does pygame.sprite.Sprite require you to define?", choices:["__init__ with self.image and self.rect","draw() method","collision() method","start() and stop()"], answer:0, explain:"All Pygame sprites need self.image (the visual) and self.rect (the position/size). Everything else is optional." },
      { id:7, q:"How do you check for key presses each frame?", choices:["pygame.get_keys()","event.type == pygame.KEY","keys = pygame.key.get_pressed()","keyboard.pressed()"], answer:2, explain:"pygame.key.get_pressed() returns a dict of ALL currently held keys. Check with keys[pygame.K_LEFT] etc." },
      { id:8, q:"What does rect.colliderect(other_rect) return?", choices:["The overlap area","True if they overlap, False if not","The distance between them","An error if not touching"], answer:1, explain:"colliderect() returns True if the two rectangles overlap (even by 1 pixel), False if not. Perfect for simple collision detection." },
      { id:9, q:"What is a 'game state' in Pygame?", choices:["The frame rate","A variable tracking which screen/mode is active","The player's score","The window size"], answer:1, explain:"A game state (like 'menu', 'playing', 'game_over') tracks which part of the game is running. Different states run different code." },
      { id:10, q:"What does sprite.kill() do?", choices:["Deletes the sprite class","Removes the sprite from all groups","Stops all sounds","Closes the game window"], answer:1, explain:"kill() removes the sprite from ALL groups it belongs to. This is the proper way to 'delete' a sprite in Pygame." },
    ]
  },
  {
    id: "midterm2", type: "midterm", title: "Midterm Exam 2", unit: null, week: 13,
    duration: 45, points: 100,
    description: "Covers Units 3 & 4: Functions, OOP, error handling, file I/O, Pygame development",
    questions: [
      { id:1, q:"What is the difference between a class and an instance?", choices:["No difference","A class is a blueprint; an instance is a specific object made from it","An instance is a blueprint; a class is a specific object","Classes are only used in Pygame"], answer:1, explain:"Class = blueprint (Student). Instance = a specific object (alice = Student('Alice')). You can create many instances from one class." },
      { id:2, q:"What does 'with open(f) as file:' do better than 'file = open(f)'?", choices:["Reads files faster","Automatically closes the file when the block ends","Allows reading and writing simultaneously","Nothing different"], answer:1, explain:"'with' is a context manager. It automatically calls file.close() when the block ends, even if an error occurs." },
      { id:3, q:"What is a sprite group useful for in Pygame?", choices:["Playing sounds","Managing multiple sprites together (update, draw, collide all at once)","Loading images","Setting window size"], answer:1, explain:"Sprite groups let you call .update(), .draw(), and collision functions on ALL sprites at once, instead of looping manually." },
      { id:4, q:"What does this code do? except Exception as e: print(e)", choices:["Catches only TypeErrors","Catches any exception and prints the error message","Causes an error","Ignores all errors silently"], answer:1, explain:"except Exception catches any exception (it's the base class). 'as e' stores the error. e has a string representation of the error message." },
      { id:5, q:"A method in a class always needs what as its first parameter?", choices:["this","cls","self","me"], answer:2, explain:"self is the convention for the first parameter of instance methods. It refers to the current object. Python passes it automatically." },
      { id:6, q:"What does pygame.sprite.groupcollide(g1, g2, True, True) do?", choices:["Moves sprites in g1 toward g2","Detects and removes all colliding sprite pairs from both groups","Checks if all sprites in g1 are inside g2","Returns the count of sprites in both groups"], answer:1, explain:"groupcollide checks ALL pairs between two groups. True,True means 'kill (remove) colliding sprites from BOTH groups'." },
      { id:7, q:"What is the purpose of __str__ in a class?", choices:["Converts all attributes to strings","Defines what print(object) shows","Stores the class as a string","Compares two objects"], answer:1, explain:"__str__ is the 'string representation' method. When you print(obj) or str(obj), Python calls obj.__str__() to get the display string." },
      { id:8, q:"Which correctly reads all lines of a file into a list?", choices:['lines = open(f).split()','with open(f) as file: lines = file.readlines()','lines = read_file(f)','lines = open(f, "lines")'], answer:1, explain:"file.readlines() returns a list where each item is one line (including the newline character). file.read() returns the whole file as one string." },
      { id:9, q:"In the Pygame game loop, why must screen.fill() come BEFORE drawing sprites?", choices:["It's just a convention","fill() clears the previous frame; drawing after shows current positions","fill() initializes the display","Sprites can't draw on unfilled screens"], answer:1, explain:"Without fill(), you'd see ghost trails of every past position. fill() paints over everything, then you draw fresh positions for this frame." },
      { id:10, q:"What does this return? \ndef double(x): return x * 2\nresult = double(double(5))", choices:["5","10","20","Error"], answer:2, explain:"double(5) = 10. Then double(10) = 20. Functions can be nested as arguments — the inner call happens first." },
      { id:11, q:"What error type is 'division by zero'?", choices:["ValueError","TypeError","ZeroDivisionError","MathError"], answer:2, explain:"ZeroDivisionError is a specific exception. Catching it: except ZeroDivisionError: — more specific than Exception." },
      { id:12, q:"How do you add a new key 'score' = 0 to dict 'd'?", choices:["d.add('score', 0)","d['score'] = 0","d.insert('score', 0)","d.score = 0"], answer:1, explain:"d['key'] = value adds or updates a key. If 'score' doesn't exist, it's created. If it does exist, it's updated." },
      { id:13, q:"What does pygame.mixer.Sound.play(-1) do?", choices:["Plays sound once","Plays sound -1 times (error)","Loops the sound forever","Plays sound at -1 volume"], answer:2, explain:".play(-1) loops forever. .play(0) plays once (default). .play(2) plays 3 times total (repeats 2 times)." },
      { id:14, q:"What is a recursive function's 'base case'?", choices:["The first function call","The condition where recursion stops and returns without calling itself","The deepest level of recursion","The function that starts the recursion"], answer:1, explain:"Base case: the condition that stops recursion. Without it, you get infinite recursion (RecursionError). Example: if n == 0: return 1" },
      { id:15, q:"Which correctly inherits from pygame.sprite.Sprite?", choices:["class Enemy(Sprite):","class Enemy extends pygame.sprite.Sprite:","class Enemy(pygame.sprite.Sprite):","class Enemy: inherits pygame.sprite.Sprite"], answer:2, explain:"Python inheritance syntax: class ChildClass(ParentClass):. Must also call super().__init__() inside __init__." },
      { id:16, q:"What does json.load(file) return?", choices:["A string of JSON","A Python dict, list, or other object","A json object","A file cursor"], answer:1, explain:"json.load() converts JSON text from a file back into Python objects: {} → dict, [] → list, etc." },
      { id:17, q:"What does rect.clamp_ip(boundary_rect) do?", choices:["Makes rect larger","Keeps rect inside boundary_rect (modifies in place)","Checks if rect is inside boundary","Clips rect to boundary size"], answer:1, explain:"clamp_ip modifies the rect in-place to keep it inside another rect. Great for keeping players on screen. 'ip' = in-place." },
      { id:18, q:"What is the Pygame event type when the user closes the window?", choices:["pygame.QUIT","pygame.CLOSE","pygame.EXIT","pygame.WINDOW_CLOSE"], answer:0, explain:"pygame.QUIT fires when the user clicks the X or presses Alt+F4. Always check for it to allow clean exit." },
      { id:19, q:"What does 'self.health -= 1' in a class method do?", choices:["Creates a local variable health","Decreases the instance's health by 1","Decreases all objects' health by 1","Raises an error if health doesn't exist"], answer:1, explain:"self.health accesses THIS object's health attribute. -= 1 decrements it. Each object has its own health." },
      { id:20, q:"Which correctly handles a FileNotFoundError?", choices:["except File: pass","except Error: pass","except FileNotFoundError: pass","catch FileNotFoundError: pass"], answer:2, explain:"except ExceptionType: is the correct syntax. 'catch' is JavaScript. FileNotFoundError is the specific Python exception for missing files." },
    ]
  },
  {
    id: "final", type: "final", title: "Final Exam", unit: null, week: 16,
    duration: 60, points: 150,
    description: "Comprehensive exam covering ALL units: Python fundamentals, Turtle, Functions/OOP, Pygame, project concepts",
    questions: [
      { id:1, q:"What is the output?\nfor i in range(1,4):\n    print(i**2)", choices:["1 4 9","1 2 3","0 1 4 9","1 4 9 16"], answer:0, explain:"range(1,4) → 1,2,3. 1²=1, 2²=4, 3²=9. Prints each on its own line." },
      { id:2, q:"Which correctly opens a file, reads it, and closes it safely?", choices:['f=open("x"); data=f.read()','with open("x") as f: data=f.read()','data=read_file("x")','open("x").read_all()'], answer:1, explain:"'with open() as f:' is the safest pattern. It guarantees the file is closed even if an error occurs inside the block." },
      { id:3, q:"What is inheritance in OOP?", choices:["Copying code between files","A class that gets the attributes and methods of a parent class","Sharing variables between functions","A list of all class instances"], answer:1, explain:"Inheritance: class Child(Parent): — Child gets all of Parent's methods and attributes, and can add or override them." },
      { id:4, q:"In Pygame, (0,0) is at the ___. In Turtle, (0,0) is at the ___.", choices:["Center / Top-left","Top-left / Center","Bottom-left / Center","Center / Bottom-left"], answer:1, explain:"Pygame: (0,0) = top-left, Y increases DOWN. Turtle: (0,0) = center, Y increases UP (math coordinates)." },
      { id:5, q:"What is a 'dictionary comprehension' that squares all values?\nd = {'a':2, 'b':3}", choices:["[k: v**2 for k,v in d]","{k: v**2 for k,v in d.items()}","dict(k, v**2 for d)","for k,v in d: {k:v**2}"], answer:1, explain:"{k: v**2 for k,v in d.items()} creates a new dict with the same keys but squared values. d.items() gives (key,value) pairs." },
      { id:6, q:"What does 'break' do inside a for loop?", choices:["Skips current iteration","Exits the loop immediately","Restarts from beginning","Raises an error"], answer:1, explain:"break exits the ENTIRE loop immediately, regardless of whether the iteration is complete." },
      { id:7, q:"A class has: def area(self): return self.w * self.h. What is self?", choices:["A global variable","The class itself","The specific instance that called the method","A parameter you must pass explicitly"], answer:2, explain:"self refers to the specific object. If rect = Rectangle(5,3), rect.area() → self.w=5, self.h=3, returns 15." },
      { id:8, q:"What turtle command draws without lifting the pen?", choices:["t.penup() → t.forward()","t.pendown() before t.forward()","t.draw()","t.trace()"], answer:1, explain:"pendown() is the default state. The turtle draws as it moves. penup() lifts the pen to move without drawing." },
      { id:9, q:"What does 'append' do to a list? x = [1,2]; x.append(3)", choices:["x becomes [3,1,2]","x becomes [1,2,3]","x becomes [1,2,[3]]","Returns [1,2,3] without changing x"], answer:1, explain:"append() adds to the END in-place. x.append(3) → x is now [1,2,3]. It modifies the original list." },
      { id:10, q:"What is the Pygame event triggered by pressing a key once?", choices:["pygame.KEYHOLD","pygame.KEYDOWN","pygame.KEY","pygame.KEYPRESS"], answer:1, explain:"KEYDOWN fires ONCE when a key is first pressed. KEYUP fires when released. pygame.key.get_pressed() fires every frame the key is held." },
      { id:11, q:"What does 'sorted(my_list, reverse=True)' return?", choices:["Sorts my_list in place","A new list sorted largest to smallest","A new list sorted smallest to largest","The largest element"], answer:1, explain:"sorted() returns a NEW sorted list without modifying the original. reverse=True sorts descending. list.sort() sorts in-place." },
      { id:12, q:"Which correctly creates an instance called 'dog' from class Animal?", choices:["dog = new Animal()","dog = Animal.create()","dog = Animal()","Animal dog = Animal()"], answer:2, explain:"dog = Animal() calls the class like a function. Python calls __init__ automatically. No 'new' keyword in Python." },
      { id:13, q:"What is the purpose of 'import random'?", choices:["Creates a random variable","Loads Python's random number module","Shuffles your code","Makes loops run in random order"], answer:1, explain:"import loads an external module. random gives access to random.randint(), random.choice(), random.shuffle(), etc." },
      { id:14, q:"What does 'sprite.rect.clamp_ip(screen.get_rect())' do in Pygame?", choices:["Checks if sprite is on screen","Keeps the sprite from going off screen","Removes sprite if off screen","Sets sprite to screen center"], answer:1, explain:"clamp_ip constrains a rect to stay inside another rect. screen.get_rect() is the screen boundaries. The sprite can't leave the window." },
      { id:15, q:"Which file mode would you use to read a CSV file?", choices:['"w"','"a"','"r"','"csv"'], answer:2, explain:'"r" opens for reading (default). "w" creates/overwrites for writing. "a" appends. "csv" is not a valid mode.' },
      { id:16, q:"What is the output?\ndef f(x, y=10):\n    return x + y\nprint(f(5))", choices:["Error","5","10","15"], answer:3, explain:"y=10 is a default parameter. Calling f(5) uses x=5 and y=10 (default). Returns 5+10=15." },
      { id:17, q:"What does 'except ValueError as e' do?", choices:["Catches only ValueError and stores the error in e","Catches all errors named 'e'","Catches ValueError and ignores it","Raises ValueError"], answer:0, explain:"'as e' stores the exception object in variable e. You can then print(e) to see the error message." },
      { id:18, q:"Which turtle command moves to (100, 200) without drawing?", choices:["t.move(100, 200)","t.penup(); t.goto(100,200); t.pendown()","t.go(100, 200)","t.goto(100,200)"], answer:1, explain:"goto(x,y) moves to coordinates. Without penup() first, it draws a line. pendown() restores drawing after repositioning." },
      { id:19, q:"What is the game loop order in Pygame?", choices:["Update → Events → Draw","Draw → Update → Events","Events → Update → Draw","Events → Draw → Update"], answer:2, explain:"Always: 1) Events (handle input), 2) Update (move/logic), 3) Draw (render). This order ensures input affects the frame being drawn." },
      { id:20, q:"What does 'for key, value in dict.items():' do?", choices:["Iterates only over keys","Iterates over (key,value) pairs","Iterates over values only","Raises TypeError"], answer:1, explain:"dict.items() returns view of (key,value) tuples. Unpacking them into 'key, value' lets you access both in each iteration." },
      { id:21, q:"What is a 'list comprehension'? Example: [x**2 for x in range(5)]", choices:["A sorted list","A concise way to create a list using a loop","A list with comments","A nested list"], answer:1, explain:"List comprehensions create lists in one line: [expression for item in iterable if condition]. Equivalent to a for loop building a list." },
      { id:22, q:"What happens if a recursive function has no base case?", choices:["It runs once","It throws SyntaxError","It causes infinite recursion (RecursionError)","It returns None"], answer:2, explain:"Without a base case, the function calls itself forever until Python hits its recursion limit and raises RecursionError." },
      { id:23, q:"How do you play a sound file in Pygame?", choices:["play('file.wav')","pygame.sound('file.wav').play()","s = pygame.mixer.Sound('file.wav'); s.play()","pygame.mixer.play('file.wav')"], answer:2, explain:"Load with pygame.mixer.Sound(filename) to get a Sound object, then call .play() on it. Always init mixer first." },
      { id:24, q:"What does 'cls' (as opposed to 'self') refer to in a class method decorated with @classmethod?", choices:["The current instance","The parent class","The class itself","A class variable named cls"], answer:2, explain:"@classmethod methods receive the class as first argument (cls), not an instance (self). Used for factory methods and class-level operations." },
      { id:25, q:"What is the purpose of pygame.init()?", choices:["Opens the game window","Initializes all Pygame modules (audio, display, etc.)","Starts the game loop","Loads default fonts"], answer:1, explain:"pygame.init() must be called before using most Pygame features. It initializes all sub-modules. Forgetting it causes cryptic errors." },
    ]
  },
];

// ─── GRADE BOOK ──────────────────────────────────────────────────────────────
const SEMESTER_PLAN = [
  { week:4,  label:"Unit 1 Quiz",     id:"q1",       pts:50  },
  { week:7,  label:"Unit 2 Quiz",     id:"q2",       pts:50  },
  { week:9,  label:"Midterm 1",       id:"midterm1", pts:100 },
  { week:10, label:"Unit 3 Quiz",     id:"q3",       pts:50  },
  { week:13, label:"Unit 4 Quiz",     id:"q4",       pts:50  },
  { week:13, label:"Midterm 2",       id:"midterm2", pts:100 },
  { week:16, label:"Final Exam",      id:"final",    pts:150 },
  { week:16, label:"Final Project",   id:"project",  pts:100 },
];

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home"); // home | unit | lesson | assessment | gradebook
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [lessonTab, setLessonTab] = useState("overview");
  const [expandedEx, setExpandedEx] = useState(null);
  const [showSolution, setShowSolution] = useState({});
  const [completedLessons, setCompletedLessons] = useState([]);
  const [timerSecs, setTimerSecs] = useState(45*60);
  const [timerLabel, setTimerLabel] = useState("Lesson Timer");
  const [timerRunning, setTimerRunning] = useState(false);
  const timerRef = useRef(null);
  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  // Gradebook
  const [savedScores, setSavedScores] = useState({});

  useEffect(() => {
    if (timerRunning) {
      timerRef.current = setInterval(() => setTimerSecs(s => Math.max(0, s-1)), 1000);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [timerRunning]);

  const fmt = s => `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;

  const startQuiz = (assessment) => {
    setSelectedAssessment(assessment);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
    setView("assessment");
  };

  const submitQuiz = () => {
    let correct = 0;
    selectedAssessment.questions.forEach(q => {
      if (quizAnswers[q.id] === q.answer) correct++;
    });
    const pct = correct / selectedAssessment.questions.length;
    const pts = Math.round(pct * selectedAssessment.points);
    setQuizScore({ correct, total: selectedAssessment.questions.length, pts, pct });
    setSavedScores(prev => ({ ...prev, [selectedAssessment.id]: pts }));
    setQuizSubmitted(true);
  };

  const typeColor = { quiz:"#4ECDC4", midterm:"#C9B1FF", final:"#FFD93D" };
  const typeBg    = { quiz:"#4ECDC422", midterm:"#C9B1FF22", final:"#FFD93D22" };

  // ── HOME ──
  if (view === "home") return (
    <div style={{minHeight:"100vh",background:"#080812",fontFamily:"'Segoe UI',system-ui,sans-serif",overflowX:"hidden"}}>
      {/* Hero */}
      <div style={{background:"linear-gradient(135deg,#0d0d20 0%,#151530 100%)",borderBottom:"1px solid #1e1e35",padding:"50px 24px 40px",textAlign:"center"}}>
        <div style={{display:"inline-flex",alignItems:"center",gap:10,background:"#ffffff0f",border:"1px solid #ffffff1a",borderRadius:30,padding:"6px 18px",marginBottom:20}}>
          <span>🐍</span><span style={{color:"#aaa",fontSize:13,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase"}}>Intro to CS with Python · Full Semester</span>
        </div>
        <h1 style={{fontSize:"clamp(36px,6vw,64px)",fontWeight:900,margin:"0 0 14px",background:"linear-gradient(135deg,#fff 0%,#a78bfa 60%,#60a5fa 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1.05}}>
          Python Classroom
        </h1>
        <p style={{color:"#777",fontSize:17,maxWidth:560,margin:"0 auto 28px"}}>
          A complete 16-week semester course — 30 lessons, 4 unit quizzes, 2 midterms, and a final exam
        </p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          {[["📚","30 Lessons"],["🐢","Turtle Graphics"],["🎮","Pygame"],["📝","4 Quizzes"],["📋","2 Midterms"],["🏆","Final Exam"]].map(([icon,label]) => (
            <span key={label} style={{background:"#ffffff0a",border:"1px solid #ffffff18",color:"#bbb",padding:"6px 14px",borderRadius:20,fontSize:13}}>{icon} {label}</span>
          ))}
        </div>
      </div>

      {/* Grade breakdown */}
      <div style={{maxWidth:900,margin:"32px auto 0",padding:"0 24px"}}>
        <div style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:16,padding:"24px",marginBottom:32}}>
          <h3 style={{color:"#888",margin:"0 0 16px",fontSize:13,textTransform:"uppercase",letterSpacing:"0.08em"}}>📊 Semester Grade Breakdown</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12}}>
            {[["4 Unit Quizzes","50 pts each","200 pts","#4ECDC4"],["2 Midterms","100 pts each","200 pts","#C9B1FF"],["Final Exam","150 pts","150 pts","#FFD93D"],["Final Project","100 pts","100 pts","#FF6B9D"],["30 Lessons","Participation","Completion","#A8E6CF"]].map(([title,sub,pts,color])=>(
              <div key={title} style={{background:"#12121f",border:`1px solid ${color}33`,borderRadius:12,padding:"14px 16px"}}>
                <div style={{color,fontWeight:700,fontSize:14,marginBottom:4}}>{title}</div>
                <div style={{color:"#666",fontSize:12}}>{sub}</div>
                <div style={{color:"#ddd",fontWeight:800,fontSize:16,marginTop:6}}>{pts}</div>
              </div>
            ))}
          </div>
          <div style={{borderTop:"1px solid #1e1e30",marginTop:16,paddingTop:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{color:"#888",fontSize:14}}>Total Points Available</span>
            <span style={{color:"white",fontWeight:900,fontSize:20}}>650 pts</span>
          </div>
        </div>

        {/* Quick access bar */}
        <div style={{display:"flex",gap:12,marginBottom:28,flexWrap:"wrap"}}>
          <button onClick={()=>setView("gradebook")} style={{background:"#1e1e30",border:"1px solid #333",color:"#ccc",padding:"10px 20px",borderRadius:10,cursor:"pointer",fontSize:14,fontWeight:600,flex:1,minWidth:140}}>
            📊 Gradebook
          </button>
          <button onClick={()=>{setSelectedAssessment(ASSESSMENTS.find(a=>a.id==="q1")); setQuizAnswers({}); setQuizSubmitted(false); setView("assessment")}} style={{background:"#4ECDC422",border:"1px solid #4ECDC444",color:"#4ECDC4",padding:"10px 20px",borderRadius:10,cursor:"pointer",fontSize:14,fontWeight:600,flex:1,minWidth:140}}>
            📝 Take a Quiz
          </button>
        </div>

        {/* Units */}
        <h2 style={{color:"#ccc",fontSize:15,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:16}}>Course Units</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16,marginBottom:40}}>
          {UNITS.map(unit => {
            const unitLessons = LESSONS.filter(l=>l.unit===unit.id);
            const done = unitLessons.filter(l=>completedLessons.includes(l.id)).length;
            const unitAssessments = ASSESSMENTS.filter(a=>a.unit===unit.id);
            return (
              <button key={unit.id} onClick={()=>{setSelectedUnit(unit); setView("unit")}} style={{background:"#0e0e1e",border:`2px solid ${done===unitLessons.length && done>0 ? unit.color : "#2a2a3e"}`,borderRadius:20,padding:28,cursor:"pointer",textAlign:"left",position:"relative",overflow:"hidden",transition:"all 0.2s"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=unit.color; e.currentTarget.style.boxShadow=`0 12px 40px ${unit.color}22`; e.currentTarget.style.transform="translateY(-3px)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=done===unitLessons.length&&done>0?unit.color:"#2a2a3e"; e.currentTarget.style.boxShadow="none"; e.currentTarget.style.transform="translateY(0)"}}>
                <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${unit.color},${unit.accent})`}}/>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
                  <div style={{background:unit.color+"22",border:`1px solid ${unit.color}44`,borderRadius:12,padding:10,fontSize:26,lineHeight:1}}>{unit.icon}</div>
                  <span style={{background:"#1a1a2e",color:"#555",padding:"3px 10px",borderRadius:8,fontSize:11,fontWeight:700}}>UNIT {unit.id} · WK {unit.weeks}</span>
                </div>
                <h3 style={{color:"white",margin:"0 0 4px",fontSize:18,fontWeight:800}}>{unit.title}</h3>
                <p style={{color:unit.color,margin:"0 0 14px",fontSize:13,fontWeight:600}}>{unit.description}</p>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <span style={{background:"#1a1a2e",color:"#666",padding:"3px 10px",borderRadius:6,fontSize:12}}>{unitLessons.length} lessons</span>
                  {unitAssessments.map(a=>(
                    <span key={a.id} style={{background:typeBg[a.type],color:typeColor[a.type],border:`1px solid ${typeColor[a.type]}33`,padding:"3px 10px",borderRadius:6,fontSize:12,fontWeight:700}}>{a.title.split(" ")[0]} {a.type==="quiz"?"Quiz":""}</span>
                  ))}
                </div>
                {/* Progress bar */}
                <div style={{marginTop:14,background:"#1a1a2e",borderRadius:4,height:4,overflow:"hidden"}}>
                  <div style={{width:`${(done/unitLessons.length)*100}%`,background:unit.color,height:"100%",transition:"width 0.3s",borderRadius:4}}/>
                </div>
                <div style={{color:"#555",fontSize:11,marginTop:4}}>{done}/{unitLessons.length} lessons done</div>
              </button>
            );
          })}
        </div>

        {/* Assessments strip */}
        <h2 style={{color:"#ccc",fontSize:15,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:16}}>Assessments</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12,marginBottom:48}}>
          {ASSESSMENTS.map(a => (
            <button key={a.id} onClick={()=>startQuiz(a)} style={{background:"#0e0e1e",border:`1px solid ${typeColor[a.type]}33`,borderRadius:14,padding:"18px 20px",cursor:"pointer",textAlign:"left",transition:"all 0.15s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=typeColor[a.type]; e.currentTarget.style.background=typeBg[a.type]}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=typeColor[a.type]+"33"; e.currentTarget.style.background="#0e0e1e"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                <span style={{background:typeBg[a.type],color:typeColor[a.type],border:`1px solid ${typeColor[a.type]}44`,padding:"2px 10px",borderRadius:20,fontSize:11,fontWeight:700,textTransform:"uppercase"}}>{a.type}</span>
                <span style={{color:"#555",fontSize:12}}>Wk {a.week}</span>
              </div>
              <div style={{color:"white",fontWeight:700,fontSize:15,marginBottom:4}}>{a.title}</div>
              <div style={{color:"#666",fontSize:12,marginBottom:8}}>{a.questions.length} questions · {a.duration} min · {a.points} pts</div>
              {savedScores[a.id] !== undefined && (
                <div style={{color:typeColor[a.type],fontWeight:700,fontSize:14}}>✓ Score: {savedScores[a.id]}/{a.points}</div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // ── UNIT VIEW ──
  if (view === "unit" && selectedUnit) {
    const unitLessons = LESSONS.filter(l=>l.unit===selectedUnit.id);
    const unitAssessments = ASSESSMENTS.filter(a=>a.unit===selectedUnit.id);
    return (
      <div style={{minHeight:"100vh",background:"#080812",fontFamily:"'Segoe UI',system-ui,sans-serif"}}>
        <div style={{background:"#0e0e1e",borderBottom:"1px solid #1e1e35",padding:"0 24px",position:"sticky",top:0,zIndex:100}}>
          <div style={{maxWidth:960,margin:"0 auto",display:"flex",alignItems:"center",gap:12,height:56}}>
            <button onClick={()=>setView("home")} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:20}}>←</button>
            <span style={{fontSize:22}}>{selectedUnit.icon}</span>
            <div>
              <div style={{fontWeight:800,fontSize:14,color:"white"}}>Unit {selectedUnit.id}: {selectedUnit.title}</div>
              <div style={{color:"#555",fontSize:12}}>Weeks {selectedUnit.weeks}</div>
            </div>
          </div>
        </div>
        <div style={{maxWidth:960,margin:"0 auto",padding:"32px 24px"}}>
          <div style={{background:`linear-gradient(135deg,${selectedUnit.color}18,${selectedUnit.accent}08)`,border:`1px solid ${selectedUnit.color}33`,borderRadius:20,padding:28,marginBottom:28}}>
            <p style={{color:"#aaa",margin:0,fontSize:15}}>{selectedUnit.description}</p>
          </div>
          {unitAssessments.length > 0 && (
            <div style={{marginBottom:24}}>
              <h3 style={{color:"#888",fontSize:13,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Unit Assessment</h3>
              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                {unitAssessments.map(a=>(
                  <button key={a.id} onClick={()=>startQuiz(a)} style={{background:typeBg[a.type],border:`1px solid ${typeColor[a.type]}44`,color:typeColor[a.type],padding:"12px 20px",borderRadius:12,cursor:"pointer",fontWeight:700,fontSize:14}}>
                    📝 {a.title} — {a.questions.length}Q / {a.duration}min / {a.points}pts {savedScores[a.id]!==undefined ? `✓ (${savedScores[a.id]}/${a.points})` : ""}
                  </button>
                ))}
              </div>
            </div>
          )}
          <h3 style={{color:"#888",fontSize:13,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Lessons</h3>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}>
            {unitLessons.map(lesson=>(
              <button key={lesson.id} onClick={()=>{setSelectedLesson(lesson); setLessonTab("overview"); setExpandedEx(null); setView("lesson")}} style={{background:"#0e0e1e",border:`1px solid ${completedLessons.includes(lesson.id)?lesson.color:"#2a2a3e"}`,borderRadius:16,padding:22,cursor:"pointer",textAlign:"left",transition:"all 0.2s",position:"relative"}}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=lesson.color; e.currentTarget.style.transform="translateY(-2px)"}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor=completedLessons.includes(lesson.id)?lesson.color:"#2a2a3e"; e.currentTarget.style.transform="translateY(0)"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <span style={{fontSize:22}}>{lesson.icon}</span>
                  <span style={{color:"#444",fontSize:11,fontWeight:700}}>WK{lesson.week} · L{lesson.id}</span>
                </div>
                <div style={{color:"white",fontWeight:700,fontSize:15,marginBottom:3}}>{lesson.title}</div>
                <div style={{color:lesson.color,fontSize:12,fontWeight:600,marginBottom:10}}>{lesson.subtitle}</div>
                <div style={{display:"flex",gap:6}}>
                  <span style={{background:"#1a1a2e",color:"#666",padding:"2px 8px",borderRadius:5,fontSize:11}}>👩‍🏫 {lesson.teacherMin}m</span>
                  <span style={{background:"#1a1a2e",color:"#666",padding:"2px 8px",borderRadius:5,fontSize:11}}>🧑‍💻 {lesson.studentMin}m</span>
                </div>
                {completedLessons.includes(lesson.id) && (
                  <div style={{position:"absolute",top:12,right:12,background:lesson.color,borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"#000",fontWeight:900}}>✓</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── LESSON VIEW ──
  if (view === "lesson" && selectedLesson) {
    const lesson = selectedLesson;
    const tabs = [{id:"overview",label:"📋 Overview"},{id:"teacher",label:"👩‍🏫 Teacher"},{id:"exercises",label:"🧑‍💻 Exercises"},{id:"timer",label:"⏱️ Timer"}];
    return (
      <div style={{minHeight:"100vh",background:"#080812",fontFamily:"'Segoe UI',system-ui,sans-serif",color:"white"}}>
        {/* Nav */}
        <div style={{background:"#0e0e1e",borderBottom:"1px solid #1e1e35",padding:"0 24px",position:"sticky",top:0,zIndex:100}}>
          <div style={{maxWidth:960,margin:"0 auto",display:"flex",alignItems:"center",gap:12,height:52}}>
            <button onClick={()=>setView("unit")} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:20}}>←</button>
            <span style={{fontSize:18}}>{lesson.icon}</span>
            <div style={{flex:1}}>
              <div style={{fontWeight:800,fontSize:13,color:"white",lineHeight:1}}>L{lesson.id}: {lesson.title}</div>
              <div style={{color:"#555",fontSize:11}}>{lesson.subtitle}</div>
            </div>
            <button onClick={()=>{if(!completedLessons.includes(lesson.id)) setCompletedLessons(p=>[...p,lesson.id]); else setCompletedLessons(p=>p.filter(id=>id!==lesson.id))}} style={{background:completedLessons.includes(lesson.id)?lesson.color+"33":"#1e1e30",border:`1px solid ${completedLessons.includes(lesson.id)?lesson.color:"#333"}`,color:completedLessons.includes(lesson.id)?lesson.color:"#666",padding:"5px 12px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:700}}>
              {completedLessons.includes(lesson.id)?"✓ Done":"Mark Done"}
            </button>
          </div>
          <div style={{maxWidth:960,margin:"0 auto",display:"flex",gap:2}}>
            {tabs.map(tab=>(
              <button key={tab.id} onClick={()=>setLessonTab(tab.id)} style={{background:"none",border:"none",borderBottom:`3px solid ${lessonTab===tab.id?lesson.color:"transparent"}`,color:lessonTab===tab.id?lesson.color:"#555",padding:"8px 14px",cursor:"pointer",fontSize:13,fontWeight:lessonTab===tab.id?700:400}}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{maxWidth:960,margin:"0 auto",padding:"28px 24px"}}>
          {/* OVERVIEW */}
          {lessonTab==="overview" && (
            <div>
              <div style={{background:`linear-gradient(135deg,${lesson.color}18,transparent)`,border:`1px solid ${lesson.color}33`,borderRadius:20,padding:28,marginBottom:20}}>
                <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:20}}>
                  <div>
                    <h2 style={{color:lesson.color,margin:"0 0 4px",fontSize:22,fontWeight:900}}>{lesson.icon} {lesson.title}</h2>
                    <p style={{color:"#aaa",margin:0}}>{lesson.subtitle}</p>
                  </div>
                  <div style={{display:"flex",gap:10}}>
                    {[["⏱","Total","45 min"],["👩‍🏫","Teacher",`${lesson.teacherMin}m`],["🧑‍💻","Practice",`${lesson.studentMin}m`]].map(([ic,lbl,val])=>(
                      <div key={lbl} style={{background:"#0a0a14",border:"1px solid #2a2a3e",borderRadius:10,padding:"10px 14px",textAlign:"center"}}>
                        <div style={{fontSize:16}}>{ic}</div>
                        <div style={{color:"white",fontWeight:800,fontSize:14}}>{val}</div>
                        <div style={{color:"#555",fontSize:10}}>{lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <h3 style={{color:"#888",fontSize:12,textTransform:"uppercase",letterSpacing:"0.08em",margin:"0 0 12px"}}>Learning Objectives</h3>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>
                  {lesson.objectives.map((obj,i)=>(
                    <div key={i} style={{background:"#0a0a14",border:"1px solid #2a2a3e",borderRadius:10,padding:"10px 14px",display:"flex",gap:8}}>
                      <span style={{color:lesson.color,fontWeight:900,fontSize:13,flexShrink:0}}>{i+1}.</span>
                      <span style={{color:"#ccc",fontSize:13,lineHeight:1.4}}>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:14,padding:22}}>
                <h3 style={{color:"#FFD93D",fontSize:12,textTransform:"uppercase",letterSpacing:"0.08em",margin:"0 0 10px"}}>🎯 Wrap-Up</h3>
                <p style={{color:"#ccc",margin:0,lineHeight:1.7,fontSize:14}}>{lesson.wrapUp}</p>
              </div>
            </div>
          )}
          {/* TEACHER */}
          {lessonTab==="teacher" && (
            <div>
              <div style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:14,padding:"14px 20px",marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:18}}>👩‍🏫</span>
                <div style={{flex:1}}><div style={{fontWeight:700,color:"#ddd",fontSize:14}}>Teacher-Led Section — {lesson.teacherMin} min</div><div style={{color:"#555",fontSize:12}}>Script & live code</div></div>
                <button onClick={()=>{setLessonTab("timer"); setTimerSecs(lesson.teacherMin*60); setTimerLabel("Teacher Section"); setTimerRunning(true)}} style={{background:lesson.color+"22",border:`1px solid ${lesson.color}44`,color:lesson.color,padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:700}}>⏱ Start Timer</button>
              </div>
              {lesson.teacherScript.map((step,idx)=>(
                <div key={idx} style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:14,padding:22,marginBottom:14}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:14}}>
                    <div style={{background:lesson.color,color:"#000",borderRadius:"50%",width:26,height:26,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13,flexShrink:0}}>{idx+1}</div>
                    <span style={{background:lesson.color+"22",color:lesson.color,border:`1px solid ${lesson.color}44`,padding:"2px 10px",borderRadius:20,fontSize:12,fontWeight:700}}>{step.phase}</span>
                  </div>
                  <p style={{color:"#ccc",lineHeight:1.7,margin:step.code?"0 0 14px":0,fontSize:14}}>{step.content}</p>
                  {step.code && (
                    <div style={{background:"#06060f",border:"1px solid #2a2a3e",borderRadius:10,padding:18,overflowX:"auto"}}>
                      <div style={{color:"#333",fontSize:10,fontFamily:"monospace",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.1em"}}>📺 Live Code</div>
                      <pre style={{margin:0,fontFamily:"'Courier New',monospace",fontSize:13,lineHeight:1.7,color:"#e8e8e8",whiteSpace:"pre-wrap"}}>
                        {step.code.split("\n").map((line,i)=>(
                          <div key={i}>
                            <span style={{color:"#333",fontSize:10,userSelect:"none"}}>{String(i+1).padStart(2," ")}  </span>
                            <span style={{color:line.trim().startsWith("#")?"#6a9955":"#e8e8e8"}}>{line}</span>
                          </div>
                        ))}
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {/* EXERCISES */}
          {lessonTab==="exercises" && (
            <div>
              <div style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:14,padding:"14px 20px",marginBottom:18,display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:18}}>🧑‍💻</span>
                <div style={{flex:1}}><div style={{fontWeight:700,color:"#ddd",fontSize:14}}>Student Practice — {lesson.studentMin} min</div><div style={{color:"#555",fontSize:12}}>3 exercises: starter → challenge → bonus</div></div>
                <button onClick={()=>{setLessonTab("timer"); setTimerSecs(lesson.studentMin*60); setTimerLabel("Practice Time"); setTimerRunning(true)}} style={{background:"#4ECDC422",border:"1px solid #4ECDC444",color:"#4ECDC4",padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:700}}>⏱ Start Timer</button>
              </div>
              {lesson.exercises.map((ex,idx)=>(
                <div key={idx} style={{background:"#0e0e1e",border:`1px solid ${expandedEx===idx?lesson.color+"55":"#2a2a3e"}`,borderRadius:14,marginBottom:14,overflow:"hidden"}}>
                  <button onClick={()=>setExpandedEx(expandedEx===idx?null:idx)} style={{background:"none",border:"none",width:"100%",padding:"18px 22px",cursor:"pointer",display:"flex",alignItems:"center",gap:12,textAlign:"left"}}>
                    <div style={{background:lesson.color+"22",border:`1px solid ${lesson.color}44`,borderRadius:10,width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center",color:lesson.color,fontWeight:900,fontSize:15,flexShrink:0}}>{idx+1}</div>
                    <div style={{flex:1}}>
                      <div style={{color:"white",fontWeight:700,fontSize:15,marginBottom:3}}>{ex.title}</div>
                      <div style={{display:"flex",gap:8}}>
                        <span style={{color:"#888",fontSize:12,fontFamily:"monospace"}}>{ex.diff}</span>
                        <span style={{color:"#555",fontSize:12}}>⏱ {ex.time}</span>
                      </div>
                    </div>
                    <span style={{color:"#555",fontSize:18}}>{expandedEx===idx?"▲":"▼"}</span>
                  </button>
                  {expandedEx===idx && (
                    <div style={{padding:"0 22px 22px"}}>
                      <div style={{background:"#1a1a2e",border:"1px solid #2a2a3e",borderRadius:10,padding:14,marginBottom:14}}>
                        <p style={{color:"#aaa",fontSize:13,margin:0,lineHeight:1.6}}>📝 {ex.inst}</p>
                      </div>
                      <div style={{background:"#06060f",border:"1px solid #2a2a3e",borderRadius:10,padding:16,marginBottom:12,overflowX:"auto"}}>
                        <div style={{color:"#333",fontSize:10,fontFamily:"monospace",marginBottom:8,textTransform:"uppercase",letterSpacing:"0.1em"}}>💻 Starter Code</div>
                        <pre style={{margin:0,fontFamily:"'Courier New',monospace",fontSize:12,lineHeight:1.7,color:"#e8e8e8",whiteSpace:"pre-wrap"}}>
                          {ex.code.split("\n").map((line,i)=>(
                            <div key={i}>
                              <span style={{color:"#2a2a3e",fontSize:10,userSelect:"none"}}>{String(i+1).padStart(2," ")}  </span>
                              <span style={{color:line.trim().startsWith("#")?"#6a9955":"#e8e8e8"}}>{line}</span>
                            </div>
                          ))}
                        </pre>
                      </div>
                      <div style={{background:"#FFD93D11",border:"1px solid #FFD93D33",borderRadius:10,padding:12}}>
                        <span style={{color:"#FFD93D",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"}}>💡 Hint</span>
                        <p style={{color:"#ccc",margin:"6px 0 0",fontSize:13,lineHeight:1.5}}>{ex.hint}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {/* TIMER */}
          {lessonTab==="timer" && (
            <div style={{maxWidth:440,margin:"0 auto"}}>
              <div style={{background:"#0e0e1e",border:`2px solid ${timerRunning?lesson.color:"#2a2a3e"}`,borderRadius:20,padding:36,textAlign:"center",marginBottom:20}}>
                <div style={{color:"#666",fontSize:12,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:6}}>{timerLabel}</div>
                <div style={{fontSize:72,fontWeight:900,fontFamily:"monospace",color:timerSecs<60?"#FF6B6B":lesson.color,lineHeight:1,marginBottom:28}}>{fmt(timerSecs)}</div>
                <div style={{display:"flex",gap:10,justifyContent:"center"}}>
                  <button onClick={()=>setTimerRunning(!timerRunning)} style={{background:timerRunning?"#FF6B6B22":lesson.color+"22",border:`1px solid ${timerRunning?"#FF6B6B44":lesson.color+"44"}`,color:timerRunning?"#FF6B6B":lesson.color,padding:"10px 24px",borderRadius:10,cursor:"pointer",fontSize:15,fontWeight:700}}>
                    {timerRunning?"⏸ Pause":"▶ Start"}
                  </button>
                  <button onClick={()=>{setTimerRunning(false); setTimerSecs(45*60)}} style={{background:"#1e1e30",border:"1px solid #333",color:"#666",padding:"10px 18px",borderRadius:10,cursor:"pointer",fontSize:15}}>↺</button>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                {[["🎓 Full","45",lesson.color],["👩‍🏫 Teacher",lesson.teacherMin,"#FF6B6B"],["🧑‍💻 Practice",lesson.studentMin,"#4ECDC4"]].map(([lbl,min,col])=>(
                  <button key={lbl} onClick={()=>{setTimerSecs(parseInt(min)*60); setTimerLabel(lbl.split(" ")[1]||lbl); setTimerRunning(true)}} style={{background:col+"11",border:`1px solid ${col}33`,color:col,padding:"14px 10px",borderRadius:10,cursor:"pointer",fontSize:12,fontWeight:600,lineHeight:1.4}}>
                    {lbl}<br/><span style={{fontSize:22,fontWeight:900}}>{min}m</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── ASSESSMENT VIEW ──
  if (view === "assessment" && selectedAssessment) {
    const a = selectedAssessment;
    const color = typeColor[a.type];
    const answered = Object.keys(quizAnswers).length;
    const totalQ = a.questions.length;
    return (
      <div style={{minHeight:"100vh",background:"#080812",fontFamily:"'Segoe UI',system-ui,sans-serif",color:"white"}}>
        {/* Header */}
        <div style={{background:"#0e0e1e",borderBottom:"1px solid #1e1e35",padding:"0 24px",position:"sticky",top:0,zIndex:100}}>
          <div style={{maxWidth:800,margin:"0 auto",display:"flex",alignItems:"center",gap:12,height:56}}>
            <button onClick={()=>{if(quizSubmitted||window.confirm("Leave this assessment? Progress will be lost.")) setView("home")}} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:20}}>←</button>
            <div style={{flex:1}}>
              <div style={{fontWeight:800,fontSize:14,color:"white"}}>{a.title}</div>
              <div style={{color:"#555",fontSize:12}}>{a.questions.length} questions · {a.duration} min · {a.points} pts</div>
            </div>
            {!quizSubmitted && (
              <div style={{color:color,fontWeight:700,fontSize:13}}>{answered}/{totalQ} answered</div>
            )}
          </div>
          {!quizSubmitted && (
            <div style={{maxWidth:800,margin:"0 auto"}}>
              <div style={{background:"#1a1a2e",height:4,borderRadius:2,overflow:"hidden",marginBottom:1}}>
                <div style={{width:`${(answered/totalQ)*100}%`,background:color,height:"100%",transition:"width 0.3s",borderRadius:2}}/>
              </div>
            </div>
          )}
        </div>

        <div style={{maxWidth:800,margin:"0 auto",padding:"28px 24px"}}>
          {/* Description */}
          <div style={{background:typeBg[a.type],border:`1px solid ${color}33`,borderRadius:16,padding:"18px 22px",marginBottom:24}}>
            <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:8}}>
              <span style={{background:typeBg[a.type],color,border:`1px solid ${color}44`,padding:"2px 12px",borderRadius:20,fontSize:12,fontWeight:700,textTransform:"uppercase"}}>{a.type}</span>
              {a.unit && <span style={{color:"#666",fontSize:12}}>Unit {a.unit}</span>}
              <span style={{color:"#666",fontSize:12}}>Week {a.week}</span>
            </div>
            <p style={{color:"#bbb",margin:0,fontSize:14,lineHeight:1.6}}>{a.description}</p>
          </div>

          {/* Score Summary */}
          {quizSubmitted && (
            <div style={{background:quizScore.pct>=0.7?"#0a1a0a":"#1a0a0a",border:`1px solid ${quizScore.pct>=0.7?"#2a4a2a":"#4a2a2a"}`,borderRadius:16,padding:"24px",marginBottom:24,textAlign:"center"}}>
              <div style={{fontSize:52,marginBottom:8}}>{quizScore.pct>=0.9?"🏆":quizScore.pct>=0.7?"✅":"📚"}</div>
              <div style={{fontSize:36,fontWeight:900,color:quizScore.pct>=0.7?"#4ECDC4":"#FF6B6B",marginBottom:4}}>{quizScore.pts} / {a.points}</div>
              <div style={{color:"#888",fontSize:16,marginBottom:4}}>{quizScore.correct} of {quizScore.total} correct ({Math.round(quizScore.pct*100)}%)</div>
              <div style={{color:quizScore.pct>=0.9?"#FFD93D":quizScore.pct>=0.7?"#4ECDC4":quizScore.pct>=0.6?"#FF8E53":"#FF6B6B",fontWeight:700,fontSize:18}}>
                {quizScore.pct>=0.9?"Excellent!":quizScore.pct>=0.8?"Great job!":quizScore.pct>=0.7?"Good work!":quizScore.pct>=0.6?"Almost there!":"Review the material and try again!"}
              </div>
              <button onClick={()=>{setView("home")}} style={{marginTop:18,background:color+"22",border:`1px solid ${color}44`,color,padding:"10px 24px",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:14}}>
                Back to Course
              </button>
            </div>
          )}

          {/* Questions */}
          {a.questions.map((q,qi)=>{
            const userAns = quizAnswers[q.id];
            const isCorrect = userAns === q.answer;
            return (
              <div key={q.id} style={{background:"#0e0e1e",border:`1px solid ${quizSubmitted?(isCorrect?"#2a4a2a":"#4a2a2a"):"#2a2a3e"}`,borderRadius:14,padding:22,marginBottom:14}}>
                <div style={{display:"flex",gap:12,marginBottom:16}}>
                  <span style={{background:quizSubmitted?(isCorrect?"#2a4a2a":"#4a2a2a"):"#1a1a2e",border:`1px solid ${quizSubmitted?(isCorrect?"#3a6a3a":"#6a3a3a"):"#333"}`,color:quizSubmitted?(isCorrect?"#4ECDC4":"#FF6B6B"):color,borderRadius:"50%",width:28,height:28,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:13,flexShrink:0}}>
                    {quizSubmitted?(isCorrect?"✓":"✗"):qi+1}
                  </span>
                  <p style={{color:"#ddd",margin:0,fontSize:15,lineHeight:1.6,whiteSpace:"pre-line"}}>{q.q}</p>
                </div>
                <div style={{display:"grid",gap:8,paddingLeft:40}}>
                  {q.choices.map((choice,ci)=>{
                    let bg="#1a1a2e", border="#2a2a3e", col="#bbb";
                    if(quizSubmitted){
                      if(ci===q.answer){bg="#0a1a0a"; border="#3a6a3a"; col="#4ECDC4";}
                      else if(ci===userAns && !isCorrect){bg="#1a0a0a"; border="#6a3a3a"; col="#FF6B6B";}
                    } else if(userAns===ci){bg=color+"22"; border=color+"66"; col=color;}
                    return (
                      <button key={ci} onClick={()=>{ if(!quizSubmitted) setQuizAnswers(prev=>({...prev,[q.id]:ci})) }} style={{background:bg,border:`1px solid ${border}`,color:col,padding:"10px 16px",borderRadius:10,cursor:quizSubmitted?"default":"pointer",textAlign:"left",fontSize:13,display:"flex",gap:10,alignItems:"center",transition:"all 0.15s"}}>
                        <span style={{color:col,opacity:0.7,flexShrink:0,fontSize:11,fontWeight:700}}>{String.fromCharCode(65+ci)}.</span>
                        {choice}
                        {quizSubmitted && ci===q.answer && <span style={{marginLeft:"auto",fontSize:14}}>✓</span>}
                        {quizSubmitted && ci===userAns && !isCorrect && <span style={{marginLeft:"auto",fontSize:14}}>✗</span>}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <div style={{marginTop:12,paddingLeft:40,background:"#0a0a14",border:"1px solid #2a2a3e",borderRadius:10,padding:12,marginLeft:40}}>
                    <span style={{color:"#FFD93D",fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"}}>📖 Explanation</span>
                    <p style={{color:"#aaa",margin:"4px 0 0",fontSize:13,lineHeight:1.5}}>{q.explain}</p>
                  </div>
                )}
              </div>
            );
          })}

          {/* Submit */}
          {!quizSubmitted && (
            <div style={{textAlign:"center",marginTop:28}}>
              {answered < totalQ && (
                <p style={{color:"#666",fontSize:13,marginBottom:12}}>{totalQ - answered} question{totalQ-answered!==1?"s":""} unanswered</p>
              )}
              <button onClick={submitQuiz} disabled={answered<totalQ} style={{background:answered>=totalQ?color+"22":"#1e1e30",border:`1px solid ${answered>=totalQ?color+"44":"#333"}`,color:answered>=totalQ?color:"#555",padding:"14px 40px",borderRadius:12,cursor:answered>=totalQ?"pointer":"not-allowed",fontSize:16,fontWeight:700}}>
                {answered>=totalQ?"Submit Assessment ✓":"Answer All Questions First"}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── GRADEBOOK ──
  if (view === "gradebook") {
    const totalEarned = Object.entries(savedScores).reduce((sum,[id,pts])=>{if(id!=="project") return sum+pts; return sum+pts;},0);
    const maxPoints = SEMESTER_PLAN.reduce((sum,item)=>sum+item.pts,0);
    const pct = totalEarned/maxPoints;
    const letterGrade = pct>=0.93?"A+":pct>=0.9?"A":pct>=0.87?"A-":pct>=0.83?"B+":pct>=0.8?"B":pct>=0.77?"B-":pct>=0.73?"C+":pct>=0.7?"C":pct>=0.67?"C-":pct>=0.6?"D":"F";
    return (
      <div style={{minHeight:"100vh",background:"#080812",fontFamily:"'Segoe UI',system-ui,sans-serif",color:"white"}}>
        <div style={{background:"#0e0e1e",borderBottom:"1px solid #1e1e35",padding:"0 24px",position:"sticky",top:0,zIndex:100}}>
          <div style={{maxWidth:700,margin:"0 auto",display:"flex",alignItems:"center",gap:12,height:56}}>
            <button onClick={()=>setView("home")} style={{background:"none",border:"none",color:"#888",cursor:"pointer",fontSize:20}}>←</button>
            <div style={{fontWeight:800,fontSize:15,color:"white"}}>📊 Gradebook</div>
          </div>
        </div>
        <div style={{maxWidth:700,margin:"0 auto",padding:"28px 24px"}}>
          <div style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:20,padding:28,marginBottom:24,textAlign:"center"}}>
            <div style={{fontSize:56,fontWeight:900,color:"#FFD93D",lineHeight:1}}>{letterGrade}</div>
            <div style={{color:"#888",fontSize:16,margin:"6px 0 2px"}}>{totalEarned} / {maxPoints} points earned</div>
            <div style={{color:"#666",fontSize:14}}>{Math.round(pct*100)}%</div>
            <div style={{background:"#1a1a2e",height:10,borderRadius:5,overflow:"hidden",marginTop:16}}>
              <div style={{width:`${pct*100}%`,background:"linear-gradient(90deg,#FFD93D,#FF8E53)",height:"100%",borderRadius:5,transition:"width 0.5s"}}/>
            </div>
          </div>
          {SEMESTER_PLAN.map(item=>{
            const earned = savedScores[item.id];
            const assessment = ASSESSMENTS.find(a=>a.id===item.id);
            const color = assessment ? typeColor[assessment.type] : "#FFD93D";
            return (
              <div key={item.id} style={{background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:14,padding:"16px 22px",marginBottom:10,display:"flex",alignItems:"center",gap:14}}>
                <div style={{width:44,height:44,borderRadius:"50%",background:earned!==undefined?"#FFD93D22":"#1a1a2e",border:`1px solid ${earned!==undefined?"#FFD93D44":"#333"}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,fontWeight:900,color:earned!==undefined?"#FFD93D":"#444",flexShrink:0}}>
                  {earned!==undefined?"✓":"—"}
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,color:"white",fontSize:14,marginBottom:2}}>{item.label}</div>
                  <div style={{color:"#555",fontSize:12}}>Week {item.week} · {item.pts} pts possible</div>
                </div>
                <div style={{textAlign:"right"}}>
                  {earned!==undefined ? (
                    <>
                      <div style={{fontWeight:800,fontSize:18,color:"#FFD93D"}}>{earned}</div>
                      <div style={{color:"#666",fontSize:11}}>/ {item.pts}</div>
                    </>
                  ) : (
                    assessment ? (
                      <button onClick={()=>startQuiz(assessment)} style={{background:color+"22",border:`1px solid ${color}44`,color,padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:700}}>Take it</button>
                    ) : (
                      <button onClick={()=>{const pts=parseInt(prompt(`Enter project score (0-${item.pts}):`)); if(!isNaN(pts)) setSavedScores(p=>({...p,[item.id]:Math.min(item.pts,Math.max(0,pts))}))}} style={{background:"#FFD93D22",border:"1px solid #FFD93D44",color:"#FFD93D",padding:"6px 14px",borderRadius:8,cursor:"pointer",fontSize:12,fontWeight:700}}>Enter Score</button>
                    )
                  )}
                </div>
              </div>
            );
          })}
          <div style={{marginTop:28,background:"#0e0e1e",border:"1px solid #2a2a3e",borderRadius:14,padding:20}}>
            <h3 style={{color:"#888",fontSize:13,textTransform:"uppercase",letterSpacing:"0.08em",margin:"0 0 14px"}}>Grade Scale</h3>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:8}}>
              {[["A+","97-100","#FFD93D"],["A","93-96","#FFD93D"],["A-","90-92","#a8d578"],["B+","87-89","#4ECDC4"],["B","83-86","#4ECDC4"],["B-","80-82","#4ECDC4"],["C+","77-79","#C9B1FF"],["C","73-76","#C9B1FF"],["C-","70-72","#C9B1FF"],["D","60-69","#FF8E53"],["F","<60","#FF6B6B"]].map(([gr,range,col])=>(
                <div key={gr} style={{background:letterGrade===gr?col+"22":"#121220",border:`1px solid ${letterGrade===gr?col+"66":"#2a2a3e"}`,borderRadius:8,padding:"8px 12px",textAlign:"center"}}>
                  <div style={{color:col,fontWeight:900,fontSize:16}}>{gr}</div>
                  <div style={{color:"#555",fontSize:11}}>{range}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}