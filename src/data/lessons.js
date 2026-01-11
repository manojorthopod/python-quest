// Python Quest Lessons
// Each lesson teaches one concept and builds on previous lessons

export const lessons = [
  // ===== WORLD 1: Python Basics =====
  {
    id: 1,
    world: "Python Basics",
    worldEmoji: "🐍",
    title: "Say Hello!",
    description: "Let's write your very first Python code! The print() command tells Python to show something on the screen.",
    example: {
      code: 'print("Hello, World!")',
      explanation: 'This tells Python to display the words "Hello, World!" on the screen.',
    },
    challenge: {
      instructions: 'Use print() to display the message: Hello, Python!',
      starterCode: '# Type your code below\n',
      hints: [
        'Start with the word print',
        'Put parentheses () after print',
        'Put your message inside quotes "" inside the parentheses',
      ],
      validation: (output) => {
        const clean = output.trim().toLowerCase();
        return clean.includes('hello') && clean.includes('python');
      },
      successMessage: "You did it! You just wrote your first Python code! 🎉",
    },
  },
  {
    id: 2,
    world: "Python Basics",
    worldEmoji: "🐍",
    title: "Print Your Name",
    description: "Now let's make it personal! You can print anything you want - try printing your own name!",
    example: {
      code: 'print("My name is Python Quest")',
      explanation: 'You can put any text inside the quotes. Python will show exactly what you write!',
    },
    challenge: {
      instructions: 'Use print() to display your name. For example: My name is Alex',
      starterCode: '# Print your name below\n',
      hints: [
        'Use print() just like before',
        'Put your message in quotes',
        'You can write anything you want!',
      ],
      validation: (output) => {
        return output.trim().length > 0;
      },
      successMessage: "Nice to meet you! You're getting the hang of this! 🌟",
    },
  },
  {
    id: 3,
    world: "Python Basics",
    worldEmoji: "🐍",
    title: "Multiple Lines",
    description: "Want to say more? You can use print() multiple times to show different things!",
    example: {
      code: 'print("Line 1")\nprint("Line 2")\nprint("Line 3")',
      explanation: 'Each print() shows on a new line. Python runs your code from top to bottom!',
    },
    challenge: {
      instructions: 'Print three different things, each on its own line. Try printing your favorite color, animal, and food!',
      starterCode: '# Print three things below\n',
      hints: [
        'Use print() three times',
        'Each print() goes on a new line',
        'Don\'t forget the quotes around your text!',
      ],
      validation: (output) => {
        const lines = output.trim().split('\n').filter(line => line.length > 0);
        return lines.length >= 3;
      },
      successMessage: "Three in a row! You're on fire! 🔥",
    },
  },

  // ===== WORLD 2: Numbers & Variables =====
  {
    id: 4,
    world: "Numbers & Variables",
    worldEmoji: "🔢",
    title: "Math Time!",
    description: "Python is great at math! You can use it like a super calculator. Try adding, subtracting, multiplying, and dividing!",
    example: {
      code: 'print(5 + 3)\nprint(10 - 4)\nprint(6 * 2)\nprint(15 / 3)',
      explanation: 'Use + for add, - for subtract, * for multiply, and / for divide. Notice: no quotes around numbers!',
    },
    challenge: {
      instructions: 'Use Python to calculate and print the answer to: 7 + 8',
      starterCode: '# Calculate 7 + 8 below\n',
      hints: [
        'Use print() to show the answer',
        'Put the math inside the parentheses',
        'No quotes needed for math!',
      ],
      validation: (output) => {
        return output.trim().includes('15');
      },
      successMessage: "Correct! Python calculated that super fast! 🧮",
    },
  },
  {
    id: 5,
    world: "Numbers & Variables",
    worldEmoji: "🔢",
    title: "Variables: Magic Boxes",
    description: "Variables are like labeled boxes that store information. You give them a name and put something inside!",
    example: {
      code: 'age = 9\nprint(age)\n\nname = "Alex"\nprint(name)',
      explanation: 'Use = to put a value in a variable. Then use the variable name to get it back!',
    },
    challenge: {
      instructions: 'Create a variable called score and set it to 100, then print it.',
      starterCode: '# Create your variable below\n',
      hints: [
        'First line: score = 100',
        'Second line: print(score)',
        'No quotes around score when printing it!',
      ],
      validation: (output) => {
        return output.trim() === '100';
      },
      successMessage: "Perfect score! You've unlocked the power of variables! 📦",
    },
  },
  {
    id: 6,
    world: "Numbers & Variables",
    worldEmoji: "🔢",
    title: "Changing Variables",
    description: "Variables can change! You can update what's inside a box anytime you want.",
    example: {
      code: 'lives = 3\nprint(lives)\nlives = lives - 1\nprint(lives)',
      explanation: 'We started with 3 lives, then lost one. The variable updates to the new value!',
    },
    challenge: {
      instructions: 'Create a variable called coins set to 10. Then add 5 more coins to it. Print the final number of coins.',
      starterCode: '# Start with 10 coins, add 5 more\n',
      hints: [
        'First: coins = 10',
        'Then: coins = coins + 5',
        'Finally: print(coins)',
      ],
      validation: (output) => {
        return output.trim() === '15';
      },
      successMessage: "Cha-ching! You've got 15 coins! 💰",
    },
  },
  {
    id: 7,
    world: "Numbers & Variables",
    worldEmoji: "🔢",
    title: "Combining Text",
    description: "You can join text together using the + sign. This is called concatenation (a fancy word for joining things)!",
    example: {
      code: 'first = "Python"\nlast = "Quest"\nprint(first + " " + last)',
      explanation: 'We joined "Python", a space " ", and "Quest" to make "Python Quest"!',
    },
    challenge: {
      instructions: 'Create two variables: greeting = "Hello" and name = "World". Print them together with a space in between.',
      starterCode: '# Join greeting and name together\n',
      hints: [
        'Create greeting = "Hello"',
        'Create name = "World"',
        'Use print(greeting + " " + name)',
      ],
      validation: (output) => {
        const clean = output.trim().toLowerCase();
        return clean.includes('hello') && clean.includes('world');
      },
      successMessage: "You're combining things like a pro! 🔗",
    },
  },

  // ===== WORLD 3: Decisions (If/Else) =====
  {
    id: 8,
    world: "Decisions",
    worldEmoji: "❓",
    title: "Making Choices",
    description: "Programs can make decisions! Use 'if' to check if something is true, and do something special when it is.",
    example: {
      code: 'age = 9\nif age >= 8:\n    print("You can ride the rollercoaster!")',
      explanation: 'If age is 8 or more, it prints the message. The code after "if" only runs when the condition is true!',
    },
    challenge: {
      instructions: 'Create a variable score = 100. If score is greater than or equal to 50, print "You passed!"',
      starterCode: 'score = 100\n# Add your if statement below\n',
      hints: [
        'Use if score >= 50:',
        'Don\'t forget the colon : at the end',
        'Indent the print with 4 spaces',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('passed');
      },
      successMessage: "You passed the if-statement test! 🎓",
    },
  },
  {
    id: 9,
    world: "Decisions",
    worldEmoji: "❓",
    title: "Either Or",
    description: "What if the condition is false? Use 'else' to do something different when the 'if' isn't true!",
    example: {
      code: 'coins = 3\nif coins >= 5:\n    print("You can buy the sword!")\nelse:\n    print("You need more coins!")',
      explanation: 'Since coins is 3 (less than 5), it runs the else part and says we need more coins!',
    },
    challenge: {
      instructions: 'Create a variable temperature = 30. If it\'s >= 25, print "It\'s hot!". Otherwise print "It\'s cool!"',
      starterCode: 'temperature = 30\n# Add if/else below\n',
      hints: [
        'Use if temperature >= 25:',
        'Add else: on a new line (no indent)',
        'Both print statements need 4 spaces indent',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('hot');
      },
      successMessage: "Hot or cool, you've got decisions down! 🌡️",
    },
  },
  {
    id: 10,
    world: "Decisions",
    worldEmoji: "❓",
    title: "Multiple Choices",
    description: "Sometimes you need more than two choices. Use 'elif' (short for 'else if') to check multiple conditions!",
    example: {
      code: 'grade = 85\nif grade >= 90:\n    print("A - Excellent!")\nelif grade >= 80:\n    print("B - Great job!")\nelif grade >= 70:\n    print("C - Good work!")\nelse:\n    print("Keep practicing!")',
      explanation: 'Python checks each condition in order and runs the first one that\'s true!',
    },
    challenge: {
      instructions: 'Create a variable points = 75. Print "Gold" if >= 100, "Silver" if >= 50, or "Bronze" otherwise.',
      starterCode: 'points = 75\n# Add if/elif/else below\n',
      hints: [
        'Start with if points >= 100:',
        'Then elif points >= 50:',
        'Finally else: for Bronze',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('silver');
      },
      successMessage: "Silver medal thinking! You're mastering decisions! 🥈",
    },
  },
  {
    id: 11,
    world: "Decisions",
    worldEmoji: "❓",
    title: "Comparing Things",
    description: "Python can compare things in many ways: equal (==), not equal (!=), greater (>), less (<), and more!",
    example: {
      code: 'password = "secret123"\nif password == "secret123":\n    print("Access granted!")\nelse:\n    print("Wrong password!")',
      explanation: 'Use == (two equals) to check if things are the same. One = is for assigning, two == is for comparing!',
    },
    challenge: {
      instructions: 'Create a variable answer = "yes". If answer equals "yes" (use ==), print "Correct!"',
      starterCode: 'answer = "yes"\n# Check if answer equals "yes"\n',
      hints: [
        'Use == to compare, not =',
        'Compare strings with quotes: answer == "yes"',
        'Don\'t forget the colon and indent!',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('correct');
      },
      successMessage: "Correct! You know how to compare! 🎯",
    },
  },

  // ===== WORLD 4: Loops =====
  {
    id: 12,
    world: "Loops",
    worldEmoji: "🔁",
    title: "Repeat After Me",
    description: "Loops let you repeat code without typing it over and over. A 'for' loop runs code a specific number of times!",
    example: {
      code: 'for i in range(3):\n    print("Hello!")',
      explanation: 'This prints "Hello!" three times. range(3) means: do this 0, 1, 2 (three times total)!',
    },
    challenge: {
      instructions: 'Use a for loop to print "Python is fun!" exactly 5 times.',
      starterCode: '# Print "Python is fun!" 5 times\n',
      hints: [
        'Use for i in range(5):',
        'Indent the print with 4 spaces',
        'The message goes in quotes',
      ],
      validation: (output) => {
        const lines = output.trim().split('\n');
        return lines.length === 5 && lines.every(line => line.toLowerCase().includes('python'));
      },
      successMessage: "Loop-de-loop! You're repeating like a pro! 🔄",
    },
  },
  {
    id: 13,
    world: "Loops",
    worldEmoji: "🔁",
    title: "Counting Up",
    description: "The loop variable (usually called 'i') changes each time through the loop. You can use it!",
    example: {
      code: 'for i in range(5):\n    print(i)',
      explanation: 'This prints 0, 1, 2, 3, 4. The range starts at 0 and stops before 5!',
    },
    challenge: {
      instructions: 'Use a for loop to print the numbers 0 through 4 (one per line).',
      starterCode: '# Print numbers 0 to 4\n',
      hints: [
        'Use for i in range(5):',
        'Print i (without quotes!)',
        'i will be 0, then 1, then 2...',
      ],
      validation: (output) => {
        const lines = output.trim().split('\n');
        return lines.length === 5 && lines[0] === '0' && lines[4] === '4';
      },
      successMessage: "You're counting like a computer! 🔢",
    },
  },
  {
    id: 14,
    world: "Loops",
    worldEmoji: "🔁",
    title: "Custom Counting",
    description: "You can tell range() where to start and stop. range(start, stop) lets you pick both!",
    example: {
      code: 'for i in range(1, 6):\n    print(i)',
      explanation: 'This prints 1, 2, 3, 4, 5. It starts at 1 and stops before 6!',
    },
    challenge: {
      instructions: 'Use a for loop to print the numbers 1 through 5 (not 0 through 4).',
      starterCode: '# Print numbers 1 to 5\n',
      hints: [
        'Use range(1, 6) - starts at 1, stops before 6',
        'for i in range(1, 6):',
        'Print i inside the loop',
      ],
      validation: (output) => {
        const lines = output.trim().split('\n');
        return lines.length === 5 && lines[0] === '1' && lines[4] === '5';
      },
      successMessage: "Custom ranges unlocked! 🎚️",
    },
  },
  {
    id: 15,
    world: "Loops",
    worldEmoji: "🔁",
    title: "While Loops",
    description: "A 'while' loop keeps going as long as something is true. Be careful - it can run forever if you're not careful!",
    example: {
      code: 'countdown = 3\nwhile countdown > 0:\n    print(countdown)\n    countdown = countdown - 1\nprint("Blast off!")',
      explanation: 'This counts down from 3 to 1, then says "Blast off!" when countdown reaches 0.',
    },
    challenge: {
      instructions: 'Create a countdown from 5 to 1, then print "Go!" at the end.',
      starterCode: 'countdown = 5\n# Add your while loop here\n',
      hints: [
        'Use while countdown > 0:',
        'Print countdown inside the loop',
        'Decrease countdown by 1 each time',
        'Print "Go!" after the loop (no indent)',
      ],
      validation: (output) => {
        const lines = output.trim().split('\n');
        return lines.length === 6 && lines[0] === '5' && lines[5].toLowerCase().includes('go');
      },
      successMessage: "5... 4... 3... 2... 1... You did it! 🚀",
    },
  },
  {
    id: 16,
    world: "Loops",
    worldEmoji: "🔁",
    title: "Loop + If Combo",
    description: "You can put an if statement inside a loop! This lets you check something each time through the loop.",
    example: {
      code: 'for i in range(1, 11):\n    if i % 2 == 0:\n        print(i)',
      explanation: 'This prints even numbers from 1-10. The % gives the remainder, so i % 2 == 0 means "divisible by 2"!',
    },
    challenge: {
      instructions: 'Print all numbers from 1 to 10, but only if they are greater than 5.',
      starterCode: '# Print numbers 1-10 that are > 5\n',
      hints: [
        'Use for i in range(1, 11):',
        'Inside the loop, use if i > 5:',
        'Print i inside the if (double indent!)',
      ],
      validation: (output) => {
        const lines = output.trim().split('\n');
        return lines.length === 5 && lines[0] === '6' && lines[4] === '10';
      },
      successMessage: "Loops and ifs together - you're a coding ninja! 🥷",
    },
  },

  // ===== WORLD 5: Functions =====
  {
    id: 17,
    world: "Functions",
    worldEmoji: "🧠",
    title: "Your First Function",
    description: "Functions are reusable blocks of code. You define them once, then call them whenever you need them!",
    example: {
      code: 'def say_hello():\n    print("Hello there!")\n\nsay_hello()\nsay_hello()',
      explanation: 'We defined a function called say_hello, then called it twice. The code inside runs each time!',
    },
    challenge: {
      instructions: 'Create a function called greet that prints "Welcome to Python Quest!". Then call it once.',
      starterCode: '# Define your function, then call it\n',
      hints: [
        'Use def greet(): to define it',
        'Indent the print inside the function',
        'Call it with greet() at the end (no indent)',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('welcome') && output.trim().toLowerCase().includes('python');
      },
      successMessage: "You created your first function! Welcome to the club! 🎪",
    },
  },
  {
    id: 18,
    world: "Functions",
    worldEmoji: "🧠",
    title: "Functions with Input",
    description: "Functions can take inputs called 'parameters'. This makes them more flexible!",
    example: {
      code: 'def greet(name):\n    print("Hello, " + name + "!")\n\ngreet("Alex")\ngreet("Sam")',
      explanation: 'The function takes a name and uses it in the message. Different input = different output!',
    },
    challenge: {
      instructions: 'Create a function called cheer that takes a name and prints "[name] is awesome!" Call it with your name.',
      starterCode: '# Create cheer function with a name parameter\n',
      hints: [
        'Use def cheer(name):',
        'Print name + " is awesome!"',
        'Call it: cheer("YourName")',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('awesome');
      },
      successMessage: "You ARE awesome! Functions with parameters unlocked! 🌟",
    },
  },
  {
    id: 19,
    world: "Functions",
    worldEmoji: "🧠",
    title: "Functions that Calculate",
    description: "Functions can do math and 'return' the answer. The return value can be used elsewhere!",
    example: {
      code: 'def double(number):\n    return number * 2\n\nresult = double(5)\nprint(result)',
      explanation: 'The function doubles a number and returns it. We save the result and print it!',
    },
    challenge: {
      instructions: 'Create a function called add_ten that takes a number and returns it plus 10. Call it with 5 and print the result.',
      starterCode: '# Create add_ten function\n',
      hints: [
        'Use def add_ten(number):',
        'Use return number + 10',
        'Save result: answer = add_ten(5)',
        'Print the answer',
      ],
      validation: (output) => {
        return output.trim() === '15';
      },
      successMessage: "Return values mastered! You're thinking like a programmer! 🧮",
    },
  },
  {
    id: 20,
    world: "Functions",
    worldEmoji: "🧠",
    title: "Multiple Parameters",
    description: "Functions can take multiple inputs! Just separate them with commas.",
    example: {
      code: 'def add(a, b):\n    return a + b\n\nprint(add(3, 7))\nprint(add(10, 20))',
      explanation: 'This function takes two numbers and adds them together!',
    },
    challenge: {
      instructions: 'Create a function called multiply that takes two numbers and returns their product. Test it with multiply(4, 5).',
      starterCode: '# Create multiply function with two parameters\n',
      hints: [
        'Use def multiply(a, b):',
        'Return a * b',
        'Print the result of multiply(4, 5)',
      ],
      validation: (output) => {
        return output.trim() === '20';
      },
      successMessage: "4 × 5 = 20! Multi-parameter functions complete! ✖️",
    },
  },

  // ===== WORLD 6: Mini Projects =====
  {
    id: 21,
    world: "Mini Projects",
    worldEmoji: "🎮",
    title: "Number Guessing Game",
    description: "Let's build a simple game! We'll set a secret number and check if a guess is correct.",
    example: {
      code: 'secret = 7\nguess = 7\n\nif guess == secret:\n    print("You got it!")\nelif guess < secret:\n    print("Too low!")\nelse:\n    print("Too high!")',
      explanation: 'This checks if the guess matches the secret number and gives hints!',
    },
    challenge: {
      instructions: 'Create a guessing game: secret = 5, guess = 3. Print "Correct!", "Too low!", or "Too high!" based on the guess.',
      starterCode: 'secret = 5\nguess = 3\n# Add your if/elif/else here\n',
      hints: [
        'Check if guess == secret first',
        'Then check if guess < secret',
        'Use else for too high',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('too low');
      },
      successMessage: "Game developer mode activated! 🎯",
    },
  },
  {
    id: 22,
    world: "Mini Projects",
    worldEmoji: "🎮",
    title: "Simple Calculator",
    description: "Build a calculator that can add, subtract, multiply, or divide based on what operation you choose!",
    example: {
      code: 'def calculate(a, b, operation):\n    if operation == "add":\n        return a + b\n    elif operation == "subtract":\n        return a - b\n\nprint(calculate(10, 3, "add"))\nprint(calculate(10, 3, "subtract"))',
      explanation: 'The function checks what operation you want and does the right math!',
    },
    challenge: {
      instructions: 'Add "multiply" and "divide" operations to the calculator. Test multiply with calculate(6, 4, "multiply").',
      starterCode: 'def calculate(a, b, operation):\n    if operation == "add":\n        return a + b\n    elif operation == "subtract":\n        return a - b\n    # Add multiply and divide below\n\nprint(calculate(6, 4, "multiply"))',
      hints: [
        'Add elif operation == "multiply":',
        'Return a * b for multiply',
        'Add elif operation == "divide":',
        'Return a / b for divide',
      ],
      validation: (output) => {
        return output.trim() === '24';
      },
      successMessage: "Calculator complete! You can do any math now! 🔢",
    },
  },
  {
    id: 23,
    world: "Mini Projects",
    worldEmoji: "🎮",
    title: "Rock Paper Scissors",
    description: "Let's code the classic game! We'll compare two choices and decide who wins.",
    example: {
      code: 'player = "rock"\ncomputer = "scissors"\n\nif player == computer:\n    print("Tie!")\nelif player == "rock" and computer == "scissors":\n    print("You win! Rock beats scissors!")',
      explanation: 'We check different combinations to see who wins!',
    },
    challenge: {
      instructions: 'Complete the game: player = "paper", computer = "rock". Print "You win! Paper beats rock!" (paper beats rock).',
      starterCode: 'player = "paper"\ncomputer = "rock"\n\n# Figure out who wins!\n',
      hints: [
        'Check if player == computer for tie',
        'Check if player == "paper" and computer == "rock"',
        'Paper beats rock, so player wins!',
      ],
      validation: (output) => {
        return output.trim().toLowerCase().includes('win') && output.trim().toLowerCase().includes('paper');
      },
      successMessage: "Rock, Paper, Scissors master! You've completed the mini projects! 🏆",
    },
  },
];

// Helper functions
export function getLesson(id) {
  return lessons.find(lesson => lesson.id === id);
}

export function getNextLesson(currentId) {
  const currentIndex = lessons.findIndex(lesson => lesson.id === currentId);
  if (currentIndex < lessons.length - 1) {
    return lessons[currentIndex + 1];
  }
  return null;
}

export function getTotalLessons() {
  return lessons.length;
}

export function getWorlds() {
  const worldMap = new Map();
  lessons.forEach(lesson => {
    if (!worldMap.has(lesson.world)) {
      worldMap.set(lesson.world, {
        name: lesson.world,
        emoji: lesson.worldEmoji,
        lessons: []
      });
    }
    worldMap.get(lesson.world).lessons.push(lesson);
  });
  return Array.from(worldMap.values());
}

export function getLessonsByWorld(worldName) {
  return lessons.filter(lesson => lesson.world === worldName);
}
