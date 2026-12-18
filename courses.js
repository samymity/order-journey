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
  doodleJourney(steps, 'robot', 'hotel', 'git', 'kitchen' or 'street') picks the scene.
  Robot pieces: frame jvm books tools beans m1 m2 m3 road pb lk db crew door cust heap note obj queue logs gc bad good
  Street pieces: street h1 h2 h3 badge ask found cams card mask mailbox postman office book auditor bad good
    street tokens: box = 🙋 visitor (request), slip = ✉ audit slip; spots: start h1 h2 h3 end s1 s2 s3 mbox office
  Kitchen pieces: kitchen manual new oven blender coffee btns fields parts spring bool call recipe rice race lock
    kitchen tokens: box = cook 1, slip = cook 2; spots: home1 home2 oven blender blender2 wait coffee rice
  Git pieces: lib book clone c1 c2 c3 check branch d2 c4 toc toc4 push pull writers conflict
    git tokens: box = 📄 page, slip = 📖 copy; spots: c1 c2 c3 c4 d1 d2 line lib book up down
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
    title: 'Tech analogies, step by step',
    tagline: 'Ink-doodle movies',
    modules: [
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
              { text: 'Library = GitHub, book = repo', at: 1 },
              { text: 'Clone: take your own copy', at: 2 },
              { text: 'Commit, log and checkout', at: 5 },
              { text: 'Branch and merge', at: 8 },
              { text: 'Push upstream, pull downstream, fix conflicts', at: 13 }
            ],
            visual: 'doodle',
            steps: doodleJourney([
              { title: 'The library', short: 'GitHub', add: ['lib'], focus: ['lib'], idea: 'One book = one repo.', text: 'GitHub is a **library** full of books. Each book is a **repo**. The red one is ours.', data: { note: 'Library = GitHub' } },
              { title: 'Take your own copy', short: 'Clone', add: ['clone', 'book', 'c1', 'c2'], focus: ['clone', 'book'], text: 'A developer takes a full copy of the book home: `git clone <url>`. The copy already has the pages written so far.', data: { slip: 'book', note: 'git clone: my own copy' } },
              { title: 'Add one more page', short: 'Commit', add: ['c3'], focus: ['c3'], idea: 'A commit is a saved page: what changed, when, and why.', text: 'You write a new page in **your copy**: a **commit**, with a date and a note. `git commit -m "chapter 1"`', data: { box: 'c3', note: 'p3 · Wed · chapter 1' } },
              { title: 'The table of contents', short: 'Log', add: ['toc'], focus: ['toc'], text: '`git log` is the **table of contents**: every page, newest first, with its date and note.', data: { note: 'git log' } },
              { title: 'Flip back to an old page', short: 'Checkout', add: ['check'], focus: ['c1', 'check'], text: '`git checkout <page>` flips back to read the book as it was. The newer pages are still there.', data: { box: 'c1', note: 'checkout: read an old page' } },
              { title: 'Start a draft copy', short: 'Branch', add: ['branch'], focus: ['branch'], idea: 'A branch lets you try a chapter without touching the main book.', text: 'A **branch** is a draft for trying a new chapter. `git switch -c chapter-2`', data: { box: 'd1', note: 'Branch chapter-2' } },
              { title: 'Keep writing the draft', short: 'Draft', add: ['d2'], focus: ['d2'], text: 'New pages go into the draft only. The main book stays as it was.', data: { box: 'd2', note: 'Main book untouched' } },
              { title: 'Merge the chapter back', short: 'Merge', add: ['c4', 'toc4'], focus: ['c4', 'toc4'], text: '**Merge** puts the draft back into your book as a new page. `git merge chapter-2`', data: { box: 'c4', note: 'Merged into main' } },
              { title: 'Push upstream', short: 'Push', add: ['push'], focus: ['push', 'lib'], text: '`git push` sends your new pages **up** to the library\u2019s book, so everyone can see them.', data: { slip: 'up', note: 'git push ⬆ upstream' } },
              { title: 'A teammate writes too', short: 'Teammate', add: ['writers'], focus: ['writers'], text: 'A teammate has their own copy. They changed a page and pushed it to the library as well.', data: { note: 'Teammate pushed a change' } },
              { title: 'Pull downstream', short: 'Pull', add: ['pull'], focus: ['pull', 'book'], text: '`git pull` brings the library\u2019s new pages **down** into your copy.', data: { slip: 'down', note: 'git pull ⬇ downstream' } },
              { title: 'A conflict', short: 'Conflict', add: ['conflict'], focus: ['conflict'], text: 'You and your teammate changed **the same line**. Git cannot guess which is right, so it stops and marks a **conflict**.', data: { box: 'line', note: 'Same line, two edits' } },
              { title: 'Fix it and push again', short: 'Resolve', focus: ['conflict', 'push'], text: 'Pick the right wording, `git add` and `git commit`, then `git push` the fixed page up to the library.', data: { box: 'line', slip: 'up', note: 'Resolve → commit → push' } },
              { title: 'In one line', short: 'Recap', focus: ['lib', 'book'], idea: 'Clone the book, add pages, push up, pull down.', text: 'The library (GitHub) keeps every book (repo). You clone a copy, add pages (commits), draft on branches, merge, **push** them up and **pull** others\u2019 pages down.', data: { note: 'Library ⬆ push · pull ⬇ my copy' } }
            ], 'git')
          }
        ]
      },
      {
        title: 'Java kitchen',
        color: '#f2c3a3',
        lessons: [
          {
            id: 'java-kitchen-movie',
            title: 'Threads are cooks, objects are appliances',
            minutes: 6,
            level: 'Beginner',
            speed: 1000,
            summary: 'Objects never act on their own. A Java program is a kitchen: cooks (threads) walk up to appliances (objects) and press their buttons (methods).',
            learn: [
              { text: 'Class = the design, new = a real appliance', at: 4 },
              { text: 'Only threads move; objects just sit there', at: 6 },
              { text: 'Methods are buttons, fields are parts', at: 10 },
              { text: 'Ask Spring for a part (dependency injection)', at: 12 },
              { text: 'One method can call another object’s method', at: 13 },
              { text: 'Race conditions and synchronized', at: 17 }
            ],
            visual: 'doodle',
            steps: doodleJourney([
              { title: 'The kitchen', short: 'Program', add: ['kitchen'], focus: ['kitchen'], text: 'Picture a Java program as a **kitchen**. Let’s fill it up.', data: { note: 'Program = kitchen' } },
              { title: 'The design (class)', short: 'Class', add: ['manual'], focus: ['manual'], idea: 'A class is only the design, not a real appliance.', text: 'A **class** is the appliance’s design or manual. `class Oven { ... }` describes an oven; it does not cook anything.', data: { note: 'class Oven = the manual' } },
              { title: 'Build one with new', short: 'new', add: ['new', 'oven'], focus: ['oven', 'new'], text: '`new Oven()` builds one real oven from the design. That real oven is an **object** (in Spring, a **bean**).', data: { note: 'new Oven() → an object' } },
              { title: 'More appliances', short: 'Objects', add: ['blender', 'coffee'], focus: ['blender', 'coffee'], text: 'Every `new` builds another object: a blender, a coffee machine.', data: { note: 'More objects' } },
              { title: 'Appliances never move', short: 'Idle', focus: ['oven', 'blender', 'coffee'], idea: 'Objects never act on their own.', text: 'Nothing happens yet. An appliance never wakes up and cooks by itself. **Objects just sit there.**', data: { note: 'Objects do nothing alone' } },
              { title: 'Hire a cook (thread)', short: 'Thread', text: 'A **cook** is a **thread**. Cooks are the only ones who move and do work.', data: { box: 'home1', note: 'Thread = cook' } },
              { title: 'The recipe', short: 'main()', add: ['recipe'], focus: ['recipe'], text: 'The cook follows a **recipe**: your code, starting at `main()`.', data: { box: 'home1', note: 'Recipe = main()' } },
              { title: 'Buttons are methods', short: 'Methods', add: ['btns'], focus: ['btns'], text: 'Each appliance has **buttons**: its **methods**. `bake(180)`, `isHot()`, `blend()`, `brew()`.', data: { box: 'home1', note: 'Methods = buttons' } },
              { title: 'Press bake(180)', short: 'Call', focus: ['oven'], text: 'The cook walks to the oven and presses `bake(180)`, then follows the steps written for that button.', data: { box: 'oven', note: 'cook calls oven.bake(180)' } },
              { title: 'Parts inside (fields)', short: 'Parts', add: ['fields', 'parts'], focus: ['fields', 'parts'], idea: 'Fields are the appliance’s parts. Its buttons use them.', text: 'Every appliance has **parts** inside: its **fields** (variables). The oven’s `temp` part now reads 180°, the coffee machine holds 12 `beans`. The buttons work by using these parts.', data: { box: 'oven', note: 'Fields = parts' } },
              { title: 'A yes/no button', short: 'Return', add: ['bool'], focus: ['bool'], text: '`isHot()` doesn’t change anything. It **returns** an answer: `true`.', data: { box: 'oven', note: 'isHot() returns boolean' } },
              { title: 'Ask Spring for a part', short: 'Inject', add: ['spring'], focus: ['spring', 'oven'], idea: 'Don’t build your own parts. Ask Spring: “give me this part”.', text: 'The oven needs a thermostat part. It doesn’t build one with `new`. It just declares it, `@Autowired Thermostat thermostat;`, and **Spring**, the parts store, fits it in. That is **dependency injection**.', data: { box: 'oven', note: 'Spring hands over the part' } },
              { title: 'One button presses another', short: 'Chain', add: ['call'], focus: ['call', 'coffee'], idea: 'A method can call another object’s method.', text: 'The steps behind `bake()` say “now press the coffee machine’s `brew()`”. The same cook walks over: one method calling another object’s method.', data: { box: 'coffee', note: 'oven → coffee.brew()' } },
              { title: 'Buy a new appliance', short: 'New class', add: ['rice'], focus: ['rice'], text: 'Need something new? Write a **helper class**, like buying a rice cooker. The same cooks can now press `cook()`.', data: { box: 'rice', note: 'new RiceCooker()' } },
              { title: 'A second cook', short: '2 threads', text: 'Hire another cook: a **second thread**. Now two cooks work at the same time.', data: { box: 'home1', slip: 'home2', note: 'Two threads' } },
              { title: 'Same blender, same moment', short: 'Race', add: ['race'], focus: ['blender', 'race'], text: 'Both cooks press the **same blender** at once. Their steps get mixed up: a **race condition**.', data: { box: 'blender', slip: 'blender2', note: 'Race condition!' } },
              { title: 'Add a lock', short: 'synchronized', add: ['lock'], remove: ['race'], focus: ['lock', 'blender'], text: '`synchronized` puts a **lock** on the blender: one cook at a time, the other waits.', data: { box: 'blender', slip: 'wait', note: 'synchronized = lock' } },
              { title: 'In one line', short: 'Recap', focus: ['kitchen'], idea: 'Cooks (threads) press buttons (methods) on appliances (objects).', text: 'Classes are designs, appliances are objects (beans), their **parts** are fields (Spring can hand you a part), methods are buttons, and **threads are the cooks** who do all the work.', data: { box: 'home1', slip: 'home2', note: 'Threads cook, objects wait' } }
            ], 'kitchen')
          }
        ]
      },
      {
        title: 'Audit as a street',
        color: '#b9d7a8',
        lessons: [
          {
            id: 'audit-street-movie',
            title: 'Audit is a street of houses with cameras',
            minutes: 6,
            level: 'Beginner',
            speed: 1000,
            summary: 'A request is a visitor walking down a street of houses. A camera on every house writes a slip, a postman carries it to the record office, and the book there answers “who did what, and when?”',
            learn: [
              { text: 'Cameras = aspects: audit every house without changing it', at: 6 },
              { text: 'An audit record: who, what, when, result', at: 7 },
              { text: 'Async: the visitor never waits for the paperwork', at: 9 },
              { text: 'Append-only books and masked secrets', at: 12 },
              { text: 'Follow one badge (correlation id) end to end', at: 14 }
            ],
            visual: 'doodle',
            steps: doodleJourney([
              { title: 'The street', short: 'Street', add: ['street'], focus: ['street'], text: 'Picture **order-service** as a street. Every request walks down it, and each house on the way does one job.', data: { note: 'Service = a street' } },
              { title: 'The houses', short: 'Houses', add: ['h1', 'h2', 'h3'], focus: ['h1', 'h2', 'h3'], text: 'The **gate house** is the Controller, the **rules house** is the RuleService, and the **store house** is the Repository that saves to the database.', data: { note: 'Each house = one class' } },
              { title: 'A visitor with a badge', short: 'Badge', add: ['badge'], focus: ['badge'], idea: 'Every record about this visit will carry the same badge number.', text: 'A request arrives: a **visitor** who wants to update order 42. At the start of the street they get a **badge**, `A-42`: the **correlation id**.', data: { box: 'start', note: 'Request + correlation id' } },
              { title: 'Into the gate house', short: 'Gate', focus: ['h1'], text: 'The gate house checks who the visitor is (**user U7**) and lets them in.', data: { box: 'h1', note: 'Controller: who are you?' } },
              { title: 'The big question', short: 'Question', add: ['ask'], focus: ['ask'], text: 'Next week someone asks: **who changed order 42, and when?** If nobody wrote it down, nobody knows. The written record is the **audit trail**.', data: { box: 'h1', note: 'Why we audit' } },
              { title: 'A camera on every house', short: 'Aspect', add: ['cams'], focus: ['cams'], idea: 'An aspect adds the same job to every house without changing the houses.', text: 'We don’t ask every house owner to keep a diary. We put a **camera** on every house: an **aspect** (`@Aspect` with `@Around`) that wraps each method call and watches it.', data: { box: 'h1', note: 'Camera = @Aspect' } },
              { title: 'The camera writes a slip', short: 'Slip', add: ['card'], focus: ['card'], idea: 'An audit record says who, what, when and the result.', text: 'As the visitor leaves the gate house, the camera writes an **audit slip**: who (user U7), what (update order 42), when (10:42) and the result (OK), plus the badge `A-42`.', data: { box: 'h1', slip: 's1', note: 'Audit record = who, what, when, result' } },
              { title: 'Drop it in the mailbox', short: 'Queue', add: ['mailbox'], focus: ['mailbox'], idea: 'The visitor never waits for the paperwork.', text: 'The camera drops the slip in the **mailbox**, a **queue** (`@Async`). The visitor walks on to the rules house straight away.', data: { box: 'h2', slip: 'mbox', note: 'Slip → queue, visitor keeps walking' } },
              { title: 'The postman', short: 'Async', add: ['postman', 'office'], focus: ['postman', 'office'], text: 'A **postman**, a background worker thread, empties the mailbox and carries the slip to the **record office**: the audit store (a table, a log file or a topic).', data: { box: 'h2', slip: 'office', note: 'Worker carries slip to the audit store' } },
              { title: 'The store house saves', short: 'Save', focus: ['h3', 'cams'], text: 'The store house saves order 42. Its camera writes **another slip with the same badge** `A-42`, so both slips belong to one visit.', data: { box: 'h3', slip: 's3', note: 'Same badge on every slip' } },
              { title: 'The record book', short: 'Append', add: ['book'], focus: ['book'], idea: 'Append-only: add lines, never edit or erase them.', text: 'In the office every slip becomes a line in the **record book**. Lines are only **added**, never changed or deleted, so nobody can quietly rewrite history.', data: { box: 'h3', slip: 'office', note: 'Append-only' } },
              { title: 'No secrets on the slip', short: 'Mask', add: ['mask'], focus: ['card', 'mask'], text: 'Passwords, tokens and full card numbers never go on a slip. They are **masked** before writing: `****1234`.', data: { box: 'h3', slip: 'office', note: 'Mask sensitive data' } },
              { title: 'The visitor goes home', short: 'Reply', text: 'The answer goes back and the visitor leaves the street. The visit is over, but the record stays in the book.', data: { box: 'end', slip: 'office', note: 'Response sent, record kept' } },
              { title: 'The auditor reads the book', short: 'Trace', add: ['auditor', 'found'], focus: ['auditor', 'book', 'found'], idea: 'Follow one badge number to rebuild the whole visit.', text: 'Next week the **auditor** opens the book, finds order 42 and follows badge `A-42` from line to line: **user U7 updated it at 10:42**, and it was saved. Question answered.', data: { slip: 'office', note: 'Trace by correlation id' } },
              { title: 'Late, never lost', short: 'Delivery', focus: ['mailbox', 'postman'], text: 'A slip may reach the book a moment after the visit. That is the price of not making visitors wait. Use a queue that keeps slips safe if the office is closed, so **none are lost**.', data: { slip: 'mbox', note: 'Eventual, but reliable' } },
              { title: 'The golden rule', short: 'Rule', add: ['bad', 'good'], focus: ['bad', 'good'], idea: 'Never keep request data in a shared field.', text: 'Each house is shared by every visitor (a **singleton bean**). If the camera reads the user from a note pinned on the house wall (a **field**), two visitors overwrite each other and slips get the wrong name. Read it from the visitor’s **own badge** (the request) instead.', data: { box: 'h2', note: 'No request data in fields' } },
              { title: 'In one line', short: 'Recap', focus: ['street', 'cams', 'book'], idea: 'Cameras write slips, the postman files them, the book keeps them forever.', text: 'Requests walk the street, **cameras** (aspects) write a slip at each house, the **mailbox and postman** (async queue) carry it away, and the **append-only book** answers who did what, and when.', data: { note: 'Audit trail in one picture' } }
            ], 'street')
          }
        ]
      }
    ]
  }
];
