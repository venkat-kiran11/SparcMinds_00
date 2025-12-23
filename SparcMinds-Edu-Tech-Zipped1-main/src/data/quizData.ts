import type { QuizData } from '../components/QuizComponent';

export const devopsQuizzes: Record<number, QuizData> = {
  1: {
    dayNumber: 1,
    dayTitle: 'What is DevOps? Why DevOps',
    questions: [
      {
        id: 1,
        question: 'What does DevOps stand for?',
        options: [
          'Development and Operations',
          'Development and Optimization',
          'Design and Operations',
          'Database and Operations',
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which of the following is a primary goal of DevOps?',
        options: [
          'Increase code complexity',
          'Reduce communication between teams',
          'Improve collaboration between development and operations',
          'Eliminate automated testing',
        ],
        correctAnswer: 2,
      },
      {
        id: 3,
        question: 'What is the main benefit of implementing DevOps practices?',
        options: [
          'Higher development costs',
          'Faster deployment cycles and improved reliability',
          'Increased manual processes',
          'Reduced software quality',
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'Which tool is commonly used for version control in DevOps?',
        options: ['Jenkins', 'Git', 'Docker', 'Kubernetes'],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'What is continuous integration (CI)?',
        options: [
          'A team building process',
          'Merging code changes into a central repository frequently',
          'A testing framework',
          'A deployment strategy',
        ],
        correctAnswer: 1,
      },
    ],
  },
  2: {
    dayNumber: 2,
    dayTitle: 'What is SDLC, Phases of SDLC, How DevOps fits',
    questions: [
      {
        id: 1,
        question: 'What does SDLC stand for?',
        options: [
          'Software Development Life Cycle',
          'System Design Life Cycle',
          'Server Deployment Logic Chain',
          'Software Delivery Life Cycle',
        ],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'Which is the first phase of SDLC?',
        options: ['Development', 'Planning', 'Testing', 'Deployment'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'How does DevOps enhance the SDLC?',
        options: [
          'By slowing down the process',
          'By automating processes and improving collaboration',
          'By removing testing phase',
          'By centralizing all decisions',
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'Which SDLC phase involves writing code?',
        options: ['Planning', 'Design', 'Development', 'Maintenance'],
        correctAnswer: 2,
      },
      {
        id: 5,
        question: 'What is the purpose of the testing phase in SDLC?',
        options: [
          'To design the database',
          'To identify and fix defects',
          'To deploy the application',
          'To gather requirements',
        ],
        correctAnswer: 1,
      },
    ],
  },
  3: {
    dayNumber: 3,
    dayTitle: 'Absolute prerequisite for learning DevOps',
    questions: [
      {
        id: 1,
        question: 'What is the most important prerequisite for learning DevOps?',
        options: [
          'Advanced mathematics',
          'Strong Linux and networking fundamentals',
          'Knowledge of all programming languages',
          'Enterprise management certification',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'Why is Linux knowledge essential for DevOps engineers?',
        options: [
          'Most servers run on Linux operating systems',
          'It is the only operating system',
          'It is required by all cloud providers',
          'It eliminates the need for Windows',
        ],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'Which of the following is NOT a prerequisite for DevOps?',
        options: ['Linux fundamentals', 'Networking basics', 'GUI development', 'Scripting knowledge'],
        correctAnswer: 2,
      },
      {
        id: 4,
        question: 'What role does scripting play in DevOps?',
        options: [
          'It is optional',
          'It automates repetitive tasks and configurations',
          'It only applies to web development',
          'It is used only for testing',
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'Which skill helps with understanding infrastructure and deployment?',
        options: ['Web design', 'Networking fundamentals', 'Graphic design', 'Audio production'],
        correctAnswer: 1,
      },
    ],
  },
  4: {
    dayNumber: 4,
    dayTitle: 'Create VM in AWS & Azure, What is API testing',
    questions: [
      {
        id: 1,
        question: 'What is a Virtual Machine (VM)?',
        options: [
          'A physical computer',
          'A software emulation of a computer',
          'A programming language',
          'A type of database',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'Which cloud provider is known for EC2 instances?',
        options: ['Google Cloud', 'AWS', 'Azure', 'DigitalOcean'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What is API testing?',
        options: [
          'Testing the visual design of an application',
          'Testing the functionality and reliability of APIs',
          'Testing only database connections',
          'Testing user interface elements',
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'Which tool is commonly used for API testing?',
        options: ['Selenium', 'Postman', 'JUnit', 'TestNG'],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'What is the main advantage of creating VMs in cloud providers?',
        options: [
          'No security',
          'Scalability and pay-as-you-go model',
          'Always free',
          'No internet required',
        ],
        correctAnswer: 1,
      },
    ],
  },
  5: {
    dayNumber: 5,
    dayTitle: 'Login to a VM & install tools',
    questions: [
      {
        id: 1,
        question: 'What protocol is commonly used to log in to a Linux VM?',
        options: ['HTTP', 'FTP', 'SSH', 'SMTP'],
        correctAnswer: 2,
      },
      {
        id: 2,
        question: 'What is SSH?',
        options: [
          'Secure Shell - for secure remote access',
          'Server Side HTML',
          'Simple System Handler',
          'Secure Socket Header',
        ],
        correctAnswer: 0,
      },
      {
        id: 3,
        question: 'Which command is used to install packages in Linux?',
        options: [
          'apt-get install',
          'download',
          'fetch',
          'pull',
        ],
        correctAnswer: 0,
      },
      {
        id: 4,
        question: 'What is a package manager in Linux?',
        options: [
          'A tool to manage graphics',
          'A system for managing software packages and dependencies',
          'A backup tool',
          'A security scanner',
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'Which of the following is a popular package manager for Debian-based Linux?',
        options: ['yum', 'apt', 'brew', 'pacman'],
        correctAnswer: 1,
      },
    ],
  },
  6: {
    dayNumber: 6,
    dayTitle: 'Basics of Linux, Linux vs Windows, Linux Architecture',
    questions: [
      {
        id: 1,
        question: 'What is Linux?',
        options: [
          'A programming language',
          'An open-source operating system',
          'A web browser',
          'A database',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'Which of the following is a key advantage of Linux?',
        options: [
          'It is proprietary',
          'It is free and open-source',
          'It requires special licenses',
          'It is only for personal use',
        ],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What is the Linux kernel?',
        options: [
          'The user interface',
          'The core of the Linux operating system',
          'A programming tool',
          'A network protocol',
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'Compared to Windows, what is a major difference in Linux?',
        options: [
          'Windows is free and Linux is paid',
          'Linux uses command-line interface, Windows uses GUI primarily',
          'Linux cannot run servers',
          'Windows is more secure than Linux',
        ],
        correctAnswer: 1,
      },
      {
        id: 5,
        question: 'Which layer of Linux architecture manages hardware?',
        options: [
          'Shell',
          'Utilities',
          'Kernel',
          'Applications',
        ],
        correctAnswer: 2,
      },
    ],
  },
  7: {
    dayNumber: 7,
    dayTitle: 'Shell scripting for DevOps Part-1',
    questions: [
      {
        id: 1,
        question: 'What is a shell script?',
        options: [
          'A visual design tool',
          'A series of commands written for a shell',
          'A database query',
          'A cloud service',
        ],
        correctAnswer: 1,
      },
      {
        id: 2,
        question: 'Which is the most common shell used in Linux?',
        options: ['csh', 'bash', 'tcsh', 'zsh'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'What does the shebang (#!) do in a script?',
        options: [
          'Adds a comment',
          'Specifies the interpreter to execute the script',
          'Declares a variable',
          'Defines a function',
        ],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: 'How do you make a shell script executable?',
        options: [
          'chmod +x filename',
          'chmod -x filename',
          'execute filename',
          'run filename',
        ],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'What is the advantage of shell scripting in DevOps?',
        options: [
          'It is very slow',
          'It automates repetitive tasks',
          'It requires GUI interaction',
          'It eliminates the need for testing',
        ],
        correctAnswer: 1,
      },
    ],
  },
};

export const getQuizByDay = (dayNumber: number): QuizData | undefined => {
  return devopsQuizzes[dayNumber];
};
