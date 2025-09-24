Utilizing AI programming, I first prompt the AI with the given problem and utilize this as a 
basic structure to edit and debug. The prompts attached would often develop a function that 
inefficiently solves the problem, with unnecessary calculations or validations. Task 1 was 
more straight forward by filtering and summing appropriate fields. Task 2 consisted of only 
referenced events, so I created a new array of objects that would solely have events that 
were referenced. The issue with this is the overhead this may cause when dealing with larger 
datasets, but the tradeoff allows future functions to operate faster and more efficiently. I 
acknowledge edge cases such as color frequency results for multiple months, zero reference to event relationships (empty referencedEvents array), and alphabetical filtering for strings longer than one character. I also included a sample event (commented out) for testing each function during development
of task 2.

JavaScript file with node (node solution.js).