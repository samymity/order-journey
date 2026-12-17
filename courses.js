/*
  COURSE DATA
  ===========
  This is the only file you need to edit to add courses, modules or lessons.
  The layout (index.html) reads window.COURSES and builds everything from it.

  Shape:
  COURSES = [ course, course, ... ]
  course  = { id, title, tagline, modules: [ module, ... ] }
  module  = { title, color, lessons: [ lesson, ... ] }
  lesson  = {
    id,            // unique across all courses; used in the link, e.g. #bubble-sort
    title, minutes, summary,
    learn: [ { text, at } ],   // "You'll learn" list; ticked when the learner reaches step number `at`
    visual,        // which animation to use: 'bars', 'cells', 'stack', 'flow' or 'doodle' (ink-doodle scene)
    page,          // OR instead of visual + steps: an HTML file shown as the whole lesson, e.g. 'robot-analogy.html'
    level,         // optional badge, e.g. 'Beginner'
    steps: [ { title, short, text, idea, stats, data } ]
                   // short: label in the step timeline (optional)
                   // idea: optional 'Key idea' box; stats: optional [['Label','value'], ...] chips on the stage
                   // data: what the visual draws
  }

  In `text` you can write **bold** and `code`. Separate paragraphs with a blank line (\n\n).

  What `data` means for each visual:
  bars  : { items:[numbers], compare:[i,j], swapped:[i,j], done:[i...], note }
  cells : { items:[values], lo, hi, mid, found, out:[i...], note }
  stack : { items:[labels, bottom first], top:true (highlight top), note }
  flow  : { nodes:[labels], active:i, done:[i...], packet:'label', note }
*/
/*
  EXTRA TABS
  Any standalone HTML page in this folder can be its own tab in the top bar.
  Add { id, title, src } below; the id is the link, e.g. #robot-analogy.
*/
window.PAGES = [
  // e.g. { id: 'my-page', title: 'My page', src: 'my-page.html' }
];

/*
  doodleJourney: for the 'doodle' visual. Write each step with add:[pieces] (and remove:[...]);
  it works out which pieces are on screen at every step, so the picture builds up like a movie.
  doodleJourney(steps, 'robot' or 'hotel') picks the scene.
  Robot pieces: frame jvm books tools beans m1 m2 m3 road pb lk db crew door cust heap note obj queue logs gc bad good
  Git pieces: book c1 c2 c3 check branch d2 c4 toc toc4 writers conflict lib push pull
    git tokens: box = 📄 page, slip = 📖 copy; spots: c1 c2 c3 c4 d1 d2 line book lib
  Hotel pieces: city cross hotel mgr you plan room single g1 g2 g3 inj1 inj2 inj3 hk rules con bad good
    hotel tokens: box = 📜 blueprint, slip = 🔑 room key; spots: plan mgr room g1 g2 g3
  data: { box: spot, slip: spot, open: true (door), note }   spots: cust desk ctrl rule repo db q logs
  lesson.speed: milliseconds per step when Play is on (default 1000).
*/
function doodleJourney(steps, scene) {
  let on = [];
  return steps.map(s => {
    on = on.filter(x => !(s.remove || []).includes(x)).concat((s.add || []).filter(x => !on.includes(x)));
    return { ...s, data: { ...(s.data || {}), scene, show: [...on], focus: s.focus || [] } };
  });
}

window.COURSES = [
  {
    id: 'algorithms',
    title: 'Algorithms, step by step',
    tagline: 'Sample course',
    modules: [
      {
        title: 'Searching and sorting',
        color: '#c7b8f0',
        lessons: [
          {
            id: 'bubble-sort',
            title: 'Bubble sort',
            minutes: 5,
            level: 'Beginner',
            summary: 'Walk through a list, swap neighbours that are out of order, and repeat. The biggest values sink to the end one pass at a time.',
            learn: [
              { text: 'How two neighbours are compared', at: 2 },
              { text: 'When a swap happens', at: 3 },
              { text: 'Why the largest value settles first', at: 6 },
              { text: 'How many passes a list needs', at: 9 }
            ],
            visual: 'bars',
            steps: [
              { title: 'An unsorted list', text: 'We start with four numbers in a random order. Our goal is to put them smallest to largest using only one move: **swap two neighbours**.', data: { items: [4, 2, 5, 1], note: 'Start: 4, 2, 5, 1' } },
              { title: 'Compare the first pair', text: 'Look at positions 0 and 1. Is the left value bigger than the right one?', data: { items: [4, 2, 5, 1], compare: [0, 1], note: '4 > 2, so they are out of order' } },
              { title: 'Swap them', text: 'Because 4 is bigger than 2, the two trade places. The bigger value moves one step to the right.', data: { items: [2, 4, 5, 1], swapped: [0, 1], note: 'Swapped 4 and 2' } },
              { title: 'Move one step right', text: 'Now compare positions 1 and 2. Here 4 is smaller than 5, so they are already in order and nothing moves.', data: { items: [2, 4, 5, 1], compare: [1, 2], note: '4 < 5, no swap' } },
              { title: 'Compare the last pair', text: '5 sits next to 1. That pair is out of order.', data: { items: [2, 4, 5, 1], compare: [2, 3], note: '5 > 1, so they are out of order' } },
              { title: 'The largest value lands', idea: 'After pass k, the last k items are final.', stats: [['Passes', '1'], ['Swaps', '2']], text: 'After the swap, 5 is at the end. One full pass always carries the largest remaining value to its final place, so we never have to look at it again.', data: { items: [2, 4, 1, 5], swapped: [2, 3], done: [3], note: 'Pass 1 done: 5 is in place' } },
              { title: 'Second pass', text: 'Repeat from the start, but stop before the finished part. 2 and 4 are fine; 4 and 1 swap, so 4 settles next.', data: { items: [2, 1, 4, 5], swapped: [1, 2], done: [2, 3], note: 'Pass 2 done: 4 is in place' } },
              { title: 'Third pass', text: 'Only one pair is left to check: 2 and 1. They swap, and the whole list is sorted.', data: { items: [1, 2, 4, 5], swapped: [0, 1], done: [0, 1, 2, 3], note: 'Pass 3 done: sorted' } },
              { title: 'What it costs', text: 'A list of **n** items needs up to **n − 1** passes, and each pass compares neighbours. That is about n² comparisons, which is fine for small lists and slow for big ones.', data: { items: [1, 2, 4, 5], done: [0, 1, 2, 3], note: '4 items, 3 passes' } }
            ]
          },
          {
            id: 'binary-search',
            title: 'Binary search',
            minutes: 4,
            level: 'Beginner',
            summary: 'In a sorted list you can find a value by checking the middle and throwing away the half that cannot hold it.',
            learn: [
              { text: 'Why the list must be sorted', at: 1 },
              { text: 'How the middle is chosen', at: 3 },
              { text: 'How half the list is ruled out each time', at: 4 },
              { text: 'Why it needs so few checks', at: 8 }
            ],
            visual: 'cells',
            steps: [
              { title: 'A sorted list', text: 'Nine numbers in order. We want to find **26**. Because the list is sorted, every value to the left of a cell is smaller and every value to the right is bigger.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], note: 'Looking for 26' } },
              { title: 'Mark the search range', text: '`lo` points at the first cell and `hi` at the last. The answer, if it exists, is somewhere between them.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 0, hi: 8, note: 'Range: positions 0 to 8' } },
              { title: 'Check the middle', text: 'The middle of 0 and 8 is position 4, which holds 21.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 0, hi: 8, mid: 4, note: 'mid = (0 + 8) / 2 = 4' } },
              { title: 'Too small', text: '21 is less than 26. Since the list is sorted, everything at or left of position 4 is also too small.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 0, hi: 8, mid: 4, note: '21 < 26, look right' } },
              { title: 'Drop the left half', idea: 'One comparison rules out half the list.', stats: [['Checks', '1'], ['Left to search', '4']], text: 'Move `lo` to position 5. Five cells were ruled out with one comparison.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 5, hi: 8, out: [0, 1, 2, 3, 4], note: 'Range: positions 5 to 8' } },
              { title: 'Check the new middle', text: 'The middle of 5 and 8 is position 6, which holds 30. That is bigger than 26.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 5, hi: 8, mid: 6, out: [0, 1, 2, 3, 4], note: '30 > 26, look left' } },
              { title: 'Drop the right half', text: 'Move `hi` to position 5. Only one cell is left.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 5, hi: 5, out: [0, 1, 2, 3, 4, 6, 7, 8], note: 'Range: position 5 only' } },
              { title: 'Found it', text: 'Position 5 holds 26. Done.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], lo: 5, hi: 5, mid: 5, found: 5, out: [0, 1, 2, 3, 4, 6, 7, 8], note: 'Found 26 at position 5' } },
              { title: 'Why it is fast', text: 'Each check halves the range, so 9 items took 3 checks. A million sorted items need only about **20**.', data: { items: [3, 8, 12, 17, 21, 26, 30, 35, 41], found: 5, out: [0, 1, 2, 3, 4, 6, 7, 8], note: '3 checks for 9 items' } }
            ]
          }
        ]
      },
      {
        title: 'Data structures',
        color: '#f0b896',
        lessons: [
          {
            id: 'stack',
            title: 'The stack',
            minutes: 4,
            summary: 'A stack is a pile: you add to the top and take from the top. The last thing in is the first thing out.',
            learn: [
              { text: 'What push does', at: 2 },
              { text: 'How to look at the top without removing it', at: 5 },
              { text: 'What pop does', at: 6 },
              { text: 'Where stacks show up in real software', at: 8 }
            ],
            visual: 'stack',
            steps: [
              { title: 'An empty stack', text: 'Think of a stack of plates. Right now there are none.', data: { items: [], note: 'Empty' } },
              { title: 'Push A', text: '**push** puts a new item on top. A is the only item, so it is also the top.', data: { items: ['A'], top: true, note: 'push(A)' } },
              { title: 'Push B', text: 'B goes on top of A. You can no longer reach A directly.', data: { items: ['A', 'B'], top: true, note: 'push(B)' } },
              { title: 'Push C', text: 'C lands on top. The order in the pile is the order they arrived.', data: { items: ['A', 'B', 'C'], top: true, note: 'push(C)' } },
              { title: 'Only the top is reachable', text: 'A stack never lets you pull from the middle. That rule is what makes it simple and fast.', data: { items: ['A', 'B', 'C'], note: '3 items' } },
              { title: 'Peek', text: '**peek** tells you what is on top, here C, without changing the stack.', data: { items: ['A', 'B', 'C'], top: true, note: 'peek() → C' } },
              { title: 'Pop', text: '**pop** removes the top item and gives it back. C was last in, so it is first out.', data: { items: ['A', 'B'], top: true, note: 'pop() → C' } },
              { title: 'Pop again', text: 'Now B comes off. A is the top once more.', data: { items: ['A'], top: true, note: 'pop() → B' } },
              { title: 'Stacks in the wild', text: 'The undo button keeps your actions on a stack, and so does the browser Back button. Programs also use a stack to remember which function to return to.', data: { items: ['A'], top: true, note: 'Last in, first out' } }
            ]
          },
          {
            id: 'queue',
            title: 'The queue',
            minutes: 3,
            summary: 'A queue is a line: items join at the back and leave from the front, in the order they arrived.',
            learn: [
              { text: 'How items join the back', at: 2 },
              { text: 'How items leave the front', at: 4 },
              { text: 'How a queue differs from a stack', at: 6 }
            ],
            visual: 'flow',
            steps: [
              { title: 'A line of stations', text: 'This visual shows a route of stations. A packet moves along it one stop at a time; it fits any process with stages.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], note: 'An empty queue' } },
              { title: 'Join the back', text: 'A new job, **J1**, joins at the back of the line.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], active: 0, packet: 'J1', note: 'enqueue(J1)' } },
              { title: 'Move up', text: 'Nobody is ahead of J1, so it moves forward.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], active: 2, done: [0, 1], packet: 'J1', note: 'J1 moves up' } },
              { title: 'Reach the front', text: 'J1 is now first in line.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], active: 3, done: [0, 1, 2], packet: 'J1', note: 'J1 is at the front' } },
              { title: 'Leave the front', text: '**dequeue** takes the item at the front: J1 is served.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], active: 4, done: [0, 1, 2, 3], packet: 'J1', note: 'dequeue() → J1' } },
              { title: 'First in, first out', text: 'A queue is fair: whoever arrived first leaves first. Printers, chat messages and web servers all use queues.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], done: [0, 1, 2, 3, 4], note: 'First in, first out' } },
              { title: 'Queue or stack?', text: 'A stack serves the **newest** item first; a queue serves the **oldest**. Pick by asking who should go next.', data: { nodes: ['Back', 'Waiting', 'Waiting', 'Front', 'Served'], done: [0, 1, 2, 3, 4], note: 'Stack: newest first. Queue: oldest first.' } }
            ]
          }
        ]
      }
,
      {
        title: 'Robot Analogy',
        color: '#8fb3e0',
        lessons: [
          {
            id: 'spring-boot-robot',
            title: 'Spring Boot as a robot',
            minutes: 8,
            level: 'Beginner',
            speed: 1000,
            summary: 'Watch a running service come to life as an ink-doodle robot, one piece per step: switch on, build the machines, open the door, then follow one request all the way through.',
            learn: [
              { text: 'What happens when the service switches on', at: 5 },
              { text: 'Beans are machines, threads are workers', at: 10 },
              { text: 'Where an object lives: heap vs notepad', at: 12 },
              { text: 'How one request travels and gets audited', at: 16 },
              { text: 'The golden rule for request data', at: 19 }
            ],
            visual: 'doodle',
            steps: doodleJourney([
              { title: 'Meet the robot', short: 'Robot', add: ['frame'], text: 'Picture **order-service** as a robot in a factory. Right now it is switched off: just an empty shell. Press **Play** and watch it come to life, one piece at a time.', data: { note: 'An empty robot, switched off' } },
              { title: 'Switch on (F5)', short: 'Switch on', add: ['jvm'], focus: ['jvm'], text: 'You press F5. The **JVM** wakes up first. It is the voice that reads the code and runs everything else.', data: { note: 'The JVM wakes up' } },
              { title: 'Read the books', short: 'Books', add: ['books'], focus: ['books'], text: 'The JVM reads two books: the **code book** (your Java steps) and the **config book** (`application-local.properties`: port, URLs, secrets). Config is read **once**, at switch-on.', data: { note: 'Code book + config book' } },
              { title: 'Open the toolbox', short: 'Toolbox', add: ['tools'], focus: ['tools'], text: 'The **toolbox** holds the Gradle libraries (Spring, Tomcat, Mongo driver). One shared box of tools for the whole robot.', data: { note: 'Gradle tools' } },
              { title: 'Build the machines', short: 'Beans', add: ['beans', 'm1', 'm2', 'm3'], focus: ['m1', 'm2', 'm3'], idea: 'A bean is built once and shared by every worker.', text: 'The Spring factory builds the **machines** (beans): `Controller`, `RuleService`, `Repository`. Each does one job, and they are wired together.', data: { note: 'Factory builds beans' } },
              { title: 'Go out on the road', short: 'VPN', add: ['road'], focus: ['road'], text: 'To reach anything outside, the robot needs the **VPN road**. Without it there is no phonebook and no locker.', data: { note: 'VPN connected' } },
              { title: 'Look up the phonebook', short: 'Phonebook', add: ['pb'], focus: ['pb'], text: 'Over the road, it asks the **phonebook** (Service history / DNS) for the addresses of the services it will call.', data: { note: 'Addresses found' } },
              { title: 'Open the locker', short: 'Vault', add: ['lk'], focus: ['lk'], text: 'Passwords never live in the code. The robot fetches them from the **locker** (Vault).', data: { note: 'Secrets from Vault' } },
              { title: 'Connect the database', short: 'DB', add: ['db'], focus: ['db'], text: 'With the password, it connects to **Mongo DB** (dev `:27017`), where orders are stored.', data: { note: 'Mongo connected' } },
              { title: 'Hire the crew', short: 'Threads', add: ['crew'], focus: ['crew'], idea: 'Machines are few and shared. Workers are many.', text: 'Tomcat starts the **crew**: threads `exec-1 … exec-10`. Each worker can run the machines, many at once.', data: { note: 'Threads ready' } },
              { title: 'Open the door', short: 'Port 8090', focus: ['door'], add: ['door'], text: 'Port **8090** opens. The robot is up and waiting for customers.', data: { open: true, note: 'Listening on :8090' } },
              { title: 'A request walks in', short: 'Request', add: ['cust', 'heap', 'note', 'obj'], focus: ['note', 'obj'], idea: 'The box lives in the godown. The worker keeps only its address.', text: 'A customer sends a request. A worker makes a **new box** (object). The box lives in the **heap** (common godown); the worker writes its **address** on its own **notepad** (stack).', data: { open: true, box: 'desk', note: 'new box, address on my notepad' } },
              { title: 'Through the Controller', short: 'Controller', focus: ['m1'], text: 'The worker carries the box to the **Controller**, which checks the request and passes it on.', data: { open: true, box: 'ctrl', note: 'Controller' } },
              { title: 'Through the RuleService', short: 'Rules', focus: ['m2'], text: 'The **RuleService** applies the business rules to the box.', data: { open: true, box: 'rule', note: 'RuleService' } },
              { title: 'Save via Repository', short: 'Save', focus: ['m3', 'db'], text: 'The **Repository** takes the box over the road and saves it in **Mongo DB**.', data: { open: true, box: 'db', note: 'Saved in Mongo' } },
              { title: 'Drop an audit slip', short: 'Audit', add: ['queue', 'logs'], focus: ['queue', 'logs'], text: 'An inspector drops an **audit slip** in the **waiting line** (queue). An audit worker picks it up later and writes it in the **record book** (logs), so the customer does not wait.', data: { open: true, box: 'rule', slip: 'logs', note: 'Slip → queue → record book' } },
              { title: 'Answer goes back', short: 'Reply', text: 'The answer travels back through the door to the customer. The worker is free for the next request.', data: { open: true, box: 'cust', note: 'Response sent' } },
              { title: 'The janitor sweeps', short: 'GC', add: ['gc'], remove: ['obj'], focus: ['gc', 'heap'], text: 'No notepad points to that box any more, so the **GC janitor** sweeps it out of the godown.', data: { open: true, note: 'Unused box removed' } },
              { title: 'The golden rule', short: 'Rule', add: ['bad', 'good'], focus: ['m2', 'note'], idea: 'Machines hold fixed things. Request data stays on the notepad.', text: '✗ Never keep request data in a **bean field**: every worker shares that machine, so one user’s data can leak into another’s.\n\n✓ Keep it in **local variables**, on the worker’s own notepad. One factory, shared machines, many workers, each with a private notepad.', data: { open: true, note: 'Local variables, not bean fields' } }
            ])
          },
          {
            id: 'robot-one-page',
            title: 'The whole picture (one page)',
            minutes: 3,
            summary: 'The original one-page ink doodle with every part labelled.',
            page: 'robot-analogy.html'
          }
        ]
      },
      {
        title: 'Spring as a hotel',
        color: '#c6deb3',
        lessons: [
          {
            id: 'spring-hotel-movie',
            title: 'Spring is a hotel, not a house',
            minutes: 6,
            level: 'Beginner',
            speed: 1000,
            summary: 'Why Spring builds your objects for you, told as a hotel: you hand over the blueprint, the manager builds the room once, and every guest who needs it gets the key.',
            learn: [
              { text: 'Why new-ing your own objects hurts', at: 2 },
              { text: 'What the IoC container (ApplicationContext) does', at: 4 },
              { text: 'How a bean is built from your blueprint', at: 7 },
              { text: 'How dependency injection hands it out', at: 10 },
              { text: 'Singletons, lifecycle hooks and config', at: 16 }
            ],
            visual: 'doodle',
            steps: doodleJourney([
              { title: 'A house in every city', short: 'Houses', add: ['city'], focus: ['city'], text: 'Without Spring, every class builds what it needs itself: `new OrderRepository()`. That is like buying a new house in every city you visit.', data: { note: 'Each class builds its own copy' } },
              { title: 'Slow, costly, hard to test', short: 'Problem', add: ['cross'], focus: ['cross'], text: 'Three classes means **three copies** of the same thing. It wastes memory, and you cannot swap in a fake one for testing.', data: { note: 'Same thing built 3 times' } },
              { title: 'The hotel opens', short: 'Hotel', add: ['hotel'], focus: ['hotel'], text: 'When the app starts, `SpringApplication.run(...)` opens the **Spring Hotel**: the IoC container.', data: { note: 'App starts: the hotel opens' } },
              { title: 'Meet the manager', short: 'Manager', add: ['mgr'], focus: ['mgr'], idea: 'The ApplicationContext builds, keeps and hands out every object.', text: 'The **manager** is the `ApplicationContext`. It will build, keep and hand out every room.', data: { note: 'ApplicationContext' } },
              { title: 'You write the blueprint', short: 'Blueprint', add: ['you', 'plan'], focus: ['plan'], text: 'You do not build the room. You write the class and mark it `@Repository`, `@Service` or `@Component`. That is the **blueprint**.', data: { box: 'plan', note: '@Repository = the blueprint' } },
              { title: 'Hand it to the manager', short: 'Scan', focus: ['mgr'], text: 'At startup Spring scans your classes and gives every blueprint to the manager.', data: { box: 'mgr', note: 'Component scan' } },
              { title: 'The room is built once', short: 'Bean', add: ['room'], focus: ['room'], idea: 'A bean is built once, at startup.', text: 'The manager builds the room: the **OrderRepository bean**. Once, at startup, not every time someone needs it.', data: { box: 'room', note: 'Bean created' } },
              { title: 'First guest checks in', short: 'Inject 1', add: ['g1', 'inj1'], focus: ['g1', 'inj1'], text: '`OrderService` asks for the room in its constructor. The manager hands over the key. This is **dependency injection**.', data: { slip: 'g1', note: 'OrderService gets the room' } },
              { title: 'Second guest', short: 'Inject 2', add: ['g2', 'inj2'], focus: ['g2'], text: '`AuditService` asks for the same room and gets a key to it.', data: { slip: 'g2', note: 'AuditService gets the room' } },
              { title: 'Third guest', short: 'Inject 3', add: ['g3', 'inj3'], focus: ['g3'], text: '`ReportService` checks in too. Nobody wrote `new`.', data: { slip: 'g3', note: 'ReportService gets the room' } },
              { title: 'One room, shared', short: 'Singleton', add: ['single'], focus: ['room', 'single'], idea: 'Singleton: one object, every guest.', text: 'All three guests share **one** room. By default every bean is a **singleton**: fast and cheap.', data: { note: '1 object, shared by all' } },
              { title: "Don't leave luggage", short: 'No fields', add: ['bad'], focus: ['bad', 'room'], text: 'Because the room is shared, never keep per-user data in a **field**. One guest\u2019s luggage would end up in another guest\u2019s stay.', data: { note: 'No per-user fields' } },
              { title: 'Keep it local', short: 'Locals', add: ['good'], focus: ['good'], text: 'Keep request data in **local variables** inside the method. Each call gets its own.', data: { note: 'Use local variables' } },
              { title: 'Housekeeping', short: 'Lifecycle', add: ['hk'], focus: ['hk'], text: '`@PostConstruct` runs setup before the first check-in; `@PreDestroy` cleans up at checkout.', data: { note: 'Lifecycle hooks' } },
              { title: 'The concierge', short: 'Tx', add: ['con'], focus: ['con'], text: '`@Transactional` is the **concierge**: it opens a database transaction around your work and commits or rolls it back.', data: { note: '@Transactional' } },
              { title: 'The rule book', short: 'Config', add: ['rules'], focus: ['rules'], text: 'Settings come from `application.yml`, the hotel rule book, read with `@Value`.', data: { note: 'Config from application.yml' } },
              { title: 'In one line', short: 'Recap', focus: ['plan', 'hotel', 'room'], idea: 'You give the plan. Spring builds it once and hands it out.', text: 'You give the plan. Spring builds the room once, looks after it, and hands it to whoever needs it. No more building a house in every city.', data: { note: 'Plan → build once → share' } }
            ], 'hotel')
          }
        ]
      },
      {
        title: 'Git as a book',
        color: '#f5e8bf',
        lessons: [
          {
            id: 'git-book-movie',
            title: 'Git is a book you write together',
            minutes: 6,
            level: 'Beginner',
            speed: 1000,
            summary: 'Git told as a book: every commit is a saved page with a date and a note, the log is the table of contents, branches are draft copies, and the library keeps the shared copy.',
            learn: [
              { text: 'What a repo and a commit are', at: 4 },
              { text: 'How git log and checkout work', at: 6 },
              { text: 'Branches and merges', at: 9 },
              { text: 'Why conflicts happen and how to fix them', at: 12 },
              { text: 'Push and pull with the shared copy', at: 15 }
            ],
            visual: 'doodle',
            steps: doodleJourney([
              { title: 'The repo is a book', short: 'Repo', add: ['book'], focus: ['book'], text: 'A Git **repository** is a book about your project. `git init` opens a fresh, empty book.', data: { note: 'git init: a new book' } },
              { title: 'Save the first page', short: 'Commit', add: ['c1'], focus: ['c1'], idea: 'A commit is a saved page: what changed, when, and why.', text: 'A **commit** saves a page: a snapshot of your files with a date and a note on what changed. `git commit -m "add title"`', data: { box: 'c1', note: 'p1 · Mon · add title' } },
              { title: 'Another page', short: 'Page 2', add: ['c2'], focus: ['c2'], text: 'Each new commit is a new page that points back to the one before it.', data: { box: 'c2', note: 'p2 · Tue · intro' } },
              { title: 'And another', short: 'Page 3', add: ['c3'], focus: ['c3'], text: 'Pages are never torn out. The book keeps its whole history.', data: { box: 'c3', note: 'p3 · Wed · chapter 1' } },
              { title: 'The table of contents', short: 'Log', add: ['toc'], focus: ['toc'], text: '`git log` is the **table of contents**: every page, newest first, with its date and note.', data: { note: 'git log' } },
              { title: 'Flip back to an old page', short: 'Checkout', add: ['check'], focus: ['c1', 'check'], text: '`git checkout <page>` flips back to an old page to read the book as it was then. The newer pages are still there.', data: { box: 'c1', note: 'checkout: read an old page' } },
              { title: 'Start a draft copy', short: 'Branch', add: ['branch'], focus: ['branch'], idea: 'A branch lets you try a chapter without touching the real book.', text: 'A **branch** is a draft copy for trying a new chapter. `git switch -c chapter-2`', data: { box: 'd1', note: 'Branch chapter-2' } },
              { title: 'Keep writing the draft', short: 'Draft', add: ['d2'], focus: ['d2'], text: 'New pages go into the draft only. The main book stays exactly as it was.', data: { box: 'd2', note: 'Main book untouched' } },
              { title: 'Merge the chapter back', short: 'Merge', add: ['c4', 'toc4'], focus: ['c4', 'toc4'], text: 'Happy with the chapter? **Merge** puts the draft back into the book as a new page. `git merge chapter-2`', data: { box: 'c4', note: 'Merged into main' } },
              { title: 'Two writers', short: 'Writers', add: ['writers'], focus: ['writers'], text: 'Two people write in their own copies of the book at the same time.', data: { note: 'Two writers, two copies' } },
              { title: 'A conflict', short: 'Conflict', add: ['conflict'], focus: ['conflict'], text: 'Both changed **the same line**. Git cannot guess which one is right, so it stops and marks the line as a **conflict**.', data: { box: 'line', note: 'Same line, two edits' } },
              { title: 'Fix it and save', short: 'Resolve', focus: ['conflict'], text: 'You pick the right wording, then save a new page with `git add` and `git commit`. Conflict fixed.', data: { box: 'line', note: 'Choose, then commit' } },
              { title: 'The library', short: 'Remote', add: ['lib'], focus: ['lib'], text: 'The shared copy lives in a **library** (a remote, like GitHub). Everyone syncs with it.', data: { note: 'The remote: origin' } },
              { title: 'Push your pages', short: 'Push', add: ['push'], focus: ['push', 'lib'], text: '`git push` sends your new pages to the library\u2019s copy.', data: { slip: 'lib', note: 'git push' } },
              { title: 'Pull theirs', short: 'Pull', add: ['pull'], focus: ['pull', 'book'], text: '`git pull` brings other writers\u2019 new pages from the library into your copy.', data: { slip: 'book', note: 'git pull' } },
              { title: 'In one line', short: 'Recap', focus: ['book', 'toc', 'lib'], idea: 'Save pages, read the contents, draft on branches, merge, and sync with the library.', text: 'Git is a book you write together: commits are pages, the log is the contents, branches are drafts, merges bring them home, and push/pull keep your copy and the library\u2019s in step.', data: { note: 'Pages · contents · drafts · library' } }
            ], 'git')
          }
        ]
      }
    ]
  }
];
