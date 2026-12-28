const lessons = [
  {
    id: "hello-java", level: "beginner", title: "Meet Java", duration: "5 min", tag: "Your first program",
    intro: "Every Java adventure starts with a tiny program. Meet the shape of a Java class and let your first message out into the world.",
    objective: "Recognize a Java class and see how a program prints a message.",
    code: `<span class="kw">class</span> <span class="type">Hello</span> {\n  <span class="kw">public static void</span> main(String[] args) {\n    System.out.println(<span class="str">"Hello, world!"</span>);\n  }\n}`,
    plainCode: `class Hello {\n  public static void main(String[] args) {\n    System.out.println("Hello, world!");\n  }\n}`,
    question: "Which line prints text to the console?", answers: ["System.out.println(\"Hello, world!\");", "class Hello {", "public static void main(String[] args) {"], correct: 0,
    explanation: "System.out.println(...) writes the text inside its parentheses, then starts a new line."
  },
  {
    id: "variables", level: "beginner", title: "Variables & types", duration: "8 min", tag: "Store a value",
    intro: "Variables give a name to information you want to use. Java asks you to say what kind of value each variable will hold.",
    objective: "Create a variable and choose a type that matches its value.",
    code: `<span class="kw">int</span> age = <span class="str">20</span>;\n<span class="kw">String</span> name = <span class="str">"Mina"</span>;\n<span class="kw">boolean</span> isLearning = <span class="str">true</span>;\n\nSystem.out.println(name + <span class="str">" is "</span> + age);`,
    plainCode: `int age = 20;\nString name = "Mina";\nboolean isLearning = true;\n\nSystem.out.println(name + " is " + age);`,
    question: "Which type is a good fit for a whole number like 42?", answers: ["String", "int", "boolean"], correct: 1,
    explanation: "int stores whole numbers. String is for text, and boolean is for true-or-false values."
  },
  {
    id: "decisions", level: "beginner", title: "Make a decision", duration: "7 min", tag: "Meet if / else",
    intro: "Programs can choose what to do next. An if statement checks a condition and runs the matching block of code.",
    objective: "Read a condition and predict which branch of an if / else runs.",
    code: `<span class="kw">int</span> score = <span class="str">82</span>;\n\n<span class="kw">if</span> (score >= <span class="str">60</span>) {\n  System.out.println(<span class="str">"You passed!"</span>);\n} <span class="kw">else</span> {\n  System.out.println(<span class="str">"Try again"</span>);\n}`,
    plainCode: `int score = 82;\n\nif (score >= 60) {\n  System.out.println("You passed!");\n} else {\n  System.out.println("Try again");\n}`,
    question: "If score is 82, which message appears?", answers: ["Try again", "You passed!", "Both messages"], correct: 1,
    explanation: "82 is greater than or equal to 60, so the if condition is true and its block runs."
  },
  {
    id: "methods", level: "intermediate", title: "Useful methods", duration: "9 min", tag: "Reusable actions",
    intro: "Methods package instructions into named actions. Give a method inputs, and it can return a useful result.",
    objective: "Read a method signature and identify its input and return type.",
    code: `<span class="kw">static int</span> add(<span class="kw">int</span> a, <span class="kw">int</span> b) {\n  <span class="kw">return</span> a + b;\n}\n\n<span class="kw">int</span> total = add(<span class="str">3</span>, <span class="str">4</span>);\nSystem.out.println(total);`,
    plainCode: `static int add(int a, int b) {\n  return a + b;\n}\n\nint total = add(3, 4);\nSystem.out.println(total);`,
    question: "What does this method return?", answers: ["A String", "An int", "Nothing (void)"], correct: 1,
    explanation: "The int before the method name is its return type. The method returns a + b, which is an integer."
  },
  {
    id: "arrays", level: "intermediate", title: "Arrays & lists", duration: "10 min", tag: "Keep things together",
    intro: "Collections let you group related values. Arrays have a fixed size; an ArrayList can grow as you add items.",
    objective: "Use an ArrayList to add and read a value.",
    code: `<span class="kw">import</span> java.util.ArrayList;\n\nArrayList&lt;String&gt; colors = <span class="kw">new</span> ArrayList&lt;&gt;();\ncolors.add(<span class="str">"blue"</span>);\ncolors.add(<span class="str">"gold"</span>);\nSystem.out.println(colors.get(<span class="str">0</span>));`,
    plainCode: `import java.util.ArrayList;\n\nArrayList<String> colors = new ArrayList<>();\ncolors.add("blue");\ncolors.add("gold");\nSystem.out.println(colors.get(0));`,
    question: "What value is at index 0?", answers: ["gold", "blue", "There is no value"], correct: 1,
    explanation: "ArrayList indexes start at 0, so the first item, blue, is at index 0."
  },
  {
    id: "classes", level: "intermediate", title: "Objects & classes", duration: "11 min", tag: "Model your ideas",
    intro: "A class is a blueprint for objects. It brings related data and behavior together in one place.",
    objective: "Connect a class, its fields, and an object created from it.",
    code: `<span class="kw">class</span> <span class="type">Dog</span> {\n  String name;\n\n  Dog(String name) {\n    <span class="kw">this</span>.name = name;\n  }\n}\n\nDog buddy = <span class="kw">new</span> Dog(<span class="str">"Buddy"</span>);`,
    plainCode: `class Dog {\n  String name;\n\n  Dog(String name) {\n    this.name = name;\n  }\n}\n\nDog buddy = new Dog("Buddy");`,
    question: "What does `new Dog(\"Buddy\")` create?", answers: ["A class definition", "A Dog object", "A String variable"], correct: 1,
    explanation: "The new keyword creates an object from the Dog class, passing \"Buddy\" to its constructor."
  },
  {
    id: "interfaces", level: "advanced", title: "Interfaces & contracts", duration: "12 min", tag: "Design with flexibility",
    intro: "An interface describes behavior a type promises to provide. Code that depends on the contract can work with many implementations.",
    objective: "Recognize how a class fulfills an interface contract.",
    code: `<span class="kw">interface</span> <span class="type">Payable</span> {\n  <span class="kw">double</span> calculatePay();\n}\n\n<span class="kw">class</span> <span class="type">Invoice</span> <span class="kw">implements</span> Payable {\n  <span class="kw">public double</span> calculatePay() {\n    <span class="kw">return</span> <span class="str">120.0</span>;\n  }\n}`,
    plainCode: `interface Payable {\n  double calculatePay();\n}\n\nclass Invoice implements Payable {\n  public double calculatePay() {\n    return 120.0;\n  }\n}`,
    question: "What does `implements Payable` tell Java?", answers: ["Invoice extends a class named Payable", "Invoice promises to provide Payable's behavior", "Payable is an object"], correct: 1,
    explanation: "A class that implements an interface agrees to provide the methods that interface declares."
  },
  {
    id: "generics", level: "advanced", title: "Generics in practice", duration: "13 min", tag: "Reusable, type-safe code",
    intro: "Generics let classes and methods work with different types while keeping compile-time type safety.",
    objective: "Understand how a type parameter makes a collection safer to use.",
    code: `<span class="kw">List&lt;String&gt;</span> names = <span class="kw">new</span> ArrayList&lt;&gt;();\nnames.add(<span class="str">"Ari"</span>);\n\n<span class="kw">String</span> first = names.get(<span class="str">0</span>);\n<span class="comment">// No cast needed: the list holds Strings.</span>`,
    plainCode: `List<String> names = new ArrayList<>();\nnames.add("Ari");\n\nString first = names.get(0);`,
    question: "What does `List<String>` ensure?", answers: ["The list can only store String values", "The list always has one item", "The list is sorted alphabetically"], correct: 0,
    explanation: "The String type parameter tells Java the list contains Strings, so it can check types and avoid manual casts."
  },
  {
    id: "streams", level: "advanced", title: "Streams & pipelines", duration: "14 min", tag: "Transform data",
    intro: "Streams let you describe data transformations as a readable pipeline: filter, map, and collect the results.",
    objective: "Follow a stream pipeline and understand what each operation changes.",
    code: `<span class="kw">List&lt;Integer&gt;</span> scores = List.of(<span class="str">45</span>, <span class="str">82</span>, <span class="str">91</span>);\n\nList&lt;Integer&gt; passing = scores.stream()\n  .filter(score -&gt; score >= <span class="str">60</span>)\n  .toList();\n\nSystem.out.println(passing); <span class="comment">// [82, 91]</span>`,
    plainCode: `List<Integer> scores = List.of(45, 82, 91);\n\nList<Integer> passing = scores.stream()\n  .filter(score -> score >= 60)\n  .toList();\n\nSystem.out.println(passing); // [82, 91]`,
    question: "Which values remain after filtering for scores >= 60?", answers: ["[45]", "[82, 91]", "[45, 82, 91]"], correct: 1,
    explanation: "The filter keeps only scores that are at least 60, so 82 and 91 remain."
  }
];

const levelInfo = {
  beginner: { title: "Start with the basics", description: "A friendly introduction to writing your first Java programs.", label: "LEVEL 01" },
  intermediate: { title: "Build your toolkit", description: "Connect the fundamentals and make your code work harder.", label: "LEVEL 02" },
  advanced: { title: "Explore what’s possible", description: "Use powerful Java ideas to write flexible, expressive programs.", label: "LEVEL 03" }
};

const state = {
  level: "beginner",
  selectedId: "hello-java",
  completed: new Set(JSON.parse(localStorage.getItem("java-club-completed") || "[]")),
  answered: {}
};

const lessonList = document.querySelector("#lesson-list");
const detail = document.querySelector("#lesson-detail-content");
const toast = document.querySelector("#toast");
let toastTimer;

function getCurrentLesson() {
  return lessons.find((lesson) => lesson.id === state.selectedId);
}

function renderLessonList() {
  const info = levelInfo[state.level];
  const visibleLessons = lessons.filter((lesson) => lesson.level === state.level);
  document.querySelector("#level-heading").textContent = info.title;
  document.querySelector("#level-description").textContent = info.description;
  document.querySelector("#path-label").textContent = info.label;
  document.querySelector("#lesson-count").textContent = `${visibleLessons.length} lessons`;

  lessonList.innerHTML = visibleLessons.map((lesson, index) => {
    const isComplete = state.completed.has(lesson.id);
    return `<button type="button" class="lesson-card${lesson.id === state.selectedId ? " active" : ""}${isComplete ? " completed" : ""}" data-lesson="${lesson.id}" aria-pressed="${lesson.id === state.selectedId}">
      <span class="lesson-number">${isComplete ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-card-copy"><strong>${lesson.title}</strong><small>${lesson.tag}</small></span>
      <span class="lesson-meta"><span>${lesson.duration}</span>${isComplete ? "<em>DONE</em>" : ""}</span>
    </button>`;
  }).join("");
}

function renderDetail() {
  const lesson = getCurrentLesson();
  const isComplete = state.completed.has(lesson.id);
  const answer = state.answered[lesson.id];
  detail.innerHTML = `<div class="detail-top"><span class="detail-level">${levelInfo[lesson.level].label} · ${lesson.tag.toUpperCase()}</span><span class="detail-duration">◷ ${lesson.duration}</span></div>
    <h2>${lesson.title}</h2>
    <p class="detail-intro">${lesson.intro}</p>
    <div class="detail-objective"><span aria-hidden="true">✦</span><div><strong>In this lesson</strong>${lesson.objective}</div></div>
    <div class="code-example"><div class="code-example-head"><span>☕ &nbsp;Example.java</span><button class="copy-button" type="button" data-copy="${lesson.id}">Copy code</button></div><pre><code>${lesson.code}</code></pre></div>
    <div class="quiz-block"><h3 class="quiz-title"><span aria-hidden="true">✳</span> Quick check</h3><p class="quiz-question">${lesson.question}</p>
      <div class="quiz-options">${lesson.answers.map((option, index) => {
        let resultClass = "";
        if (answer !== undefined && index === lesson.correct) resultClass = " correct";
        else if (answer === index && index !== lesson.correct) resultClass = " incorrect";
        return `<button type="button" class="quiz-option${resultClass}" data-answer="${index}" ${answer !== undefined ? "disabled" : ""}>${String.fromCharCode(65 + index)}. &nbsp;${option}</button>`;
      }).join("")}</div>
      <p class="quiz-feedback${answer === lesson.correct ? " good" : answer !== undefined ? " try-again" : ""}" role="status">${answer === lesson.correct ? `Nice work! ${lesson.explanation}` : answer !== undefined ? "Not quite. The correct answer is highlighted above — take another look at the example." : ""}</p>
    </div>
    <div class="detail-bottom"><span class="lesson-tip">A little practice goes a long way.</span><button type="button" class="complete-button${isComplete ? " done" : ""}" data-complete="${lesson.id}">${isComplete ? "✓ Completed" : "Mark complete"}</button></div>`;
}

function renderProgress() {
  const count = state.completed.size;
  const percent = Math.min(100, (count / lessons.length) * 100);
  document.querySelector("#sidebar-completed").textContent = count;
  document.querySelector("#top-completed").textContent = count;
  document.querySelector("#sidebar-progress").style.width = `${percent}%`;
}

function render() {
  renderLessonList();
  renderDetail();
  renderProgress();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2300);
}

document.querySelector(".level-picker").addEventListener("click", (event) => {
  const tab = event.target.closest("[data-level]");
  if (!tab) return;
  state.level = tab.dataset.level;
  state.selectedId = lessons.find((lesson) => lesson.level === state.level).id;
  document.querySelectorAll(".level-tab").forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-selected", String(selected));
  });
  render();
});

lessonList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-lesson]");
  if (!card) return;
  state.selectedId = card.dataset.lesson;
  render();
});

detail.addEventListener("click", async (event) => {
  const option = event.target.closest("[data-answer]");
  if (option) {
    const lesson = getCurrentLesson();
    state.answered[lesson.id] = Number(option.dataset.answer);
    renderDetail();
    return;
  }

  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    const lessonId = completeButton.dataset.complete;
    if (state.completed.has(lessonId)) {
      state.completed.delete(lessonId);
      showToast("Lesson moved back to your learning list.");
    } else {
      state.completed.add(lessonId);
      showToast("Lovely work — lesson complete! ✨");
    }
    localStorage.setItem("java-club-completed", JSON.stringify([...state.completed]));
    render();
    return;
  }

  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) {
    const lesson = lessons.find((item) => item.id === copyButton.dataset.copy);
    try {
      await navigator.clipboard.writeText(lesson.plainCode);
      copyButton.textContent = "Copied!";
      window.setTimeout(() => { if (copyButton.isConnected) copyButton.textContent = "Copy code"; }, 1500);
    } catch (error) {
      showToast("Clipboard access is unavailable in this browser.");
    }
  }
});

render();
