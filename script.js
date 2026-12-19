/* ==========================================
   HAMMING LAB
   LEARNING MODE
   HAMMING (7,4) - EVEN PARITY
========================================== */

let currentChapter = 1;
let completedChapters = [];


/* ==========================================
   CHAPTER CONTENT
========================================== */

const lessons = {

    1: {
        title: "Hamming Code Basics",

        learn: `
            <h2>What is Hamming Code?</h2>

            <p>
                Hamming Code is an error-detection and
                error-correction technique used in digital
                communication and computer systems.
            </p>

            <p>
                It adds extra bits called check bits or
                parity bits to the original data.
            </p>

            <h2>Understanding the Bits</h2>

            <div class="calculation-box">
                <b>Data Bits (M)</b><br>
                The original information that needs
                to be transmitted.
            </div>

            <div class="calculation-box">
                <b>Check Bits (K)</b><br>
                Additional bits used to detect and
                correct errors.
            </div>

            <h2>Hamming (7,4)</h2>

            <p>Hamming (7,4) consists of:</p>

            <ul>
                <li>7 total bits</li>
                <li>4 data bits</li>
                <li>3 check bits</li>
            </ul>

            <div class="calculation-box">
                Total Word = M + K<br>
                = 4 + 3<br>
                = 7 bits
            </div>

            <h2>Even Parity</h2>

            <p>
                Even parity ensures that the total number
                of 1s in each parity group is even.
            </p>

            <div class="calculation-box">
                1 XOR 1 = 0<br>
                1 XOR 0 = 1<br>
                0 XOR 0 = 0
            </div>
        `,

        example: `
            <h2>Understanding the XOR Operation</h2>

            <p>
                XOR is used to calculate the check bits.
                It produces 1 when the number of 1s
                is odd, and 0 when it is even.
            </p>

            <div class="calculation-box">
                0 XOR 0 = 0<br>
                0 XOR 1 = 1<br>
                1 XOR 0 = 1<br>
                1 XOR 1 = 0
            </div>

            <p>For example:</p>

            <div class="calculation-box">
                1 XOR 0 XOR 1 = 0
            </div>

            <p>
                There are two 1s, so the result is 0
                to maintain even parity.
            </p>
        `,

        question: "How many data bits are used in Hamming (7,4)?",
        answer: "4"
    },


    2: {
        title: "Arranging Bit Positions",

        learn: `
            <h2>Bit Position Arrangement</h2>

            <p>
                Hamming (7,4) uses seven positions.
                Check bits are placed at positions
                that are powers of two.
            </p>

            <div class="calculation-box">
                2<sup>0</sup> = 1<br>
                2<sup>1</sup> = 2<br>
                2<sup>2</sup> = 4
            </div>

            <p>
                Therefore, check bits are located
                at positions 1, 2 and 4.
            </p>

            <p>
                The remaining positions 3, 5, 6 and 7
                contain data bits.
            </p>
        `,

        example: `
            <h2>Bit Position Table</h2>

            <p>
                The table below shows the arrangement
                from position 7 to position 1.
            </p>

            <div class="calculation-box">

                <div class="bit-table">
                    <div>7</div><div>6</div><div>5</div>
                    <div>4</div><div>3</div><div>2</div><div>1</div>
                </div>

                <div class="bit-table bit-names">
                    <div>D4</div><div>D3</div><div>D2</div>
                    <div>C4</div><div>D1</div><div>C2</div><div>C1</div>
                </div>

            </div>

            <h3>Remember!</h3>

            <ul>
                <li>C1 is at position 1.</li>
                <li>C2 is at position 2.</li>
                <li>C4 is at position 4.</li>
                <li>Data bits occupy the other positions.</li>
            </ul>

            <p>D1 is the rightmost data bit.</p>
        `,

        question: "Which position contains check bit C2?",
        answer: "2"
    },


    3: {
        title: "Calculating Word Stored",

        learn: `
            <h2>What is Word Stored?</h2>

            <p>
                Word Stored refers to the original binary data
                after the check bits have been calculated and added.
            </p>

            <p>
                In this example, our original 4-bit data is:
            </p>

            <div class="calculation-box">
                <b>Original Data = 1010</b>
            </div>

            <p>
                The data bits are placed at positions 7, 6, 5 and 3.
                The check bits are placed at positions 4, 2 and 1.
            </p>

            <div class="calculation-box">
                Position: 7  6  5  4  3  2  1<br>
                Bit:      1  0  1 C4  0 C2 C1<br>
                Type:    D4 D3 D2 C4 D1 C2 C1
            </div>

            <p>
                Next, we calculate the three check bits
                using even parity.
            </p>
        `,

        example: `
            <h2>Step 1: Given Data</h2>

            <div class="calculation-box">
                Original Data = 1010<br>
                D4 = 1, D3 = 0, D2 = 1, D1 = 0
            </div>

            <p>
                Place the four data bits in positions 7, 6, 5 and 3.
                Positions 4, 2 and 1 are reserved for check bits.
            </p>

            <div class="calculation-box">

                <p><b>Bit Positions</b></p>

                <div class="bit-table">
                    <div>7</div><div>6</div><div>5</div>
                    <div>4</div><div>3</div><div>2</div><div>1</div>
                </div>

                <p><b>Bit Values</b></p>

                <div class="bit-table">
                    <div>1</div><div>0</div><div>1</div>
                    <div>C4</div><div>0</div><div>C2</div><div>C1</div>
                </div>

                <p><b>Bit Types</b></p>

                <div class="bit-table bit-names">
                    <div>D4</div><div>D3</div><div>D2</div>
                    <div>C4</div><div>D1</div><div>C2</div><div>C1</div>
                </div>

            </div>

            <h2>Step 2: Calculate C1</h2>

            <p>C1 checks positions 1, 3, 5 and 7.</p>

            <div class="calculation-box">
                C1 = D1 XOR D2 XOR D4<br><br>
                C1 = 0 XOR 1 XOR 1<br><br>
                <b>C1 = 0</b>
            </div>

            <h2>Step 3: Calculate C2</h2>

            <p>C2 checks positions 2, 3, 6 and 7.</p>

            <div class="calculation-box">
                C2 = D1 XOR D3 XOR D4<br><br>
                C2 = 0 XOR 0 XOR 1<br><br>
                <b>C2 = 1</b>
            </div>

            <h2>Step 4: Calculate C4</h2>

            <p>C4 checks positions 4, 5, 6 and 7.</p>

            <div class="calculation-box">
                C4 = D2 XOR D3 XOR D4<br><br>
                C4 = 1 XOR 0 XOR 1<br><br>
                <b>C4 = 0</b>
            </div>

            <h2>Step 5: Construct Word Stored</h2>

            <p>
                Insert the calculated check bits into positions
                4, 2 and 1. The complete word has seven bits.
            </p>

            <div class="calculation-box">

                <p><b>Bit Positions</b></p>

                <div class="bit-table">
                    <div>7</div><div>6</div><div>5</div>
                    <div>4</div><div>3</div><div>2</div><div>1</div>
                </div>

                <p><b>Word Stored</b></p>

                <div class="bit-table">
                    <div>1</div><div>0</div><div>1</div>
                    <div>0</div><div>0</div><div>1</div><div>0</div>
                </div>

                <p><b>Bit Types</b></p>

                <div class="bit-table bit-names">
                    <div>D4</div><div>D3</div><div>D2</div>
                    <div>C4</div><div>D1</div><div>C2</div><div>C1</div>
                </div>

            </div>

            <div class="calculation-box">
                <b>Word Stored = 1010010</b><br><br>
                Data bits = 1010<br>
                Check bits (C4 C2 C1) = 010
            </div>

            <p class="correct">
                ✓ Original encoded word completed!
            </p>
        `,

        question: "What is the value of C2 in this example?",
        answer: "1"
    },


    4: {
        title: "Calculating Word Fetched",

        learn: `
            <h2>What is Word Fetched?</h2>

            <p>
                Word Fetched refers to the binary word
                received after transmission.
            </p>

            <p>
                During transmission, an error may occur
                and change one of the bits.
            </p>

            <p>
                In this example, the bit at position 6
                changes from 0 to 1.
            </p>

            <div class="calculation-box">
                Word Stored  = 1010010<br>
                Word Fetched = 1110010
            </div>

            <p>
                The received word still contains seven bits:
                four data bits and three received check bits.
                We then recalculate the check-bit values
                using the received data.
            </p>
        `,

        example: `
            <h2>Step 1: Compare Both Words</h2>

            <div class="calculation-box">

                <p><b>Bit Positions</b></p>

                <div class="bit-table">
                    <div>7</div><div>6</div><div>5</div>
                    <div>4</div><div>3</div><div>2</div><div>1</div>
                </div>

                <p><b>Word Stored</b></p>

                <div class="bit-table">
                    <div>1</div><div>0</div><div>1</div>
                    <div>0</div><div>0</div><div>1</div><div>0</div>
                </div>

                <p><b>Word Fetched</b></p>

                <div class="bit-table">
                    <div>1</div><div>1</div><div>1</div>
                    <div>0</div><div>0</div><div>1</div><div>0</div>
                </div>

                <p><b>Bit Types</b></p>

                <div class="bit-table bit-names">
                    <div>D4</div><div>D3</div><div>D2</div>
                    <div>C4</div><div>D1</div><div>C2</div><div>C1</div>
                </div>

            </div>

            <p>
                The bit at position 6 changed from 0 to 1.
                Therefore, the received data bits are now 1110
                when read from D4 to D1.
            </p>

            <h2>Step 2: Recalculate C1</h2>

            <p>C1 uses data positions 3, 5 and 7.</p>

            <div class="calculation-box">
                C1' = D1 XOR D2 XOR D4<br><br>
                C1' = 0 XOR 1 XOR 1<br><br>
                <b>C1' = 0</b>
            </div>

            <h2>Step 3: Recalculate C2</h2>

            <p>C2 uses data positions 3, 6 and 7.</p>

            <div class="calculation-box">
                C2' = D1 XOR D3 XOR D4<br><br>
                C2' = 0 XOR 1 XOR 1<br><br>
                <b>C2' = 0</b>
            </div>

            <h2>Step 4: Recalculate C4</h2>

            <p>C4 uses data positions 5, 6 and 7.</p>

            <div class="calculation-box">
                C4' = D2 XOR D3 XOR D4<br><br>
                C4' = 1 XOR 1 XOR 1<br><br>
                <b>C4' = 1</b>
            </div>

            <h2>Step 5: Recalculated Check Bits</h2>

            <div class="calculation-box">
                Order: C4' C2' C1'<br><br>
                Recalculated Check Bits = 1 0 0<br><br>
                <b>100</b>
            </div>

            <p>
                These are the newly calculated check bits.
                The received check bits in Word Fetched remain
                010. We compare both sets in the next chapter.
            </p>
        `,

        question: "What are the recalculated check bits in C4 C2 C1 order?",
        answer: "100"
    },


    5: {
        title: "Error Detection and Correction",

        learn: `
            <h2>Detecting the Error</h2>

            <p>
                After recalculating the check bits from
                the received data, we compare them with
                the check bits that were originally stored.
            </p>

            <p>
                The difference between the two sets
                produces a binary value called the syndrome.
            </p>

            <h2>What is Syndrome?</h2>

            <p>
                A syndrome is a binary value that indicates
                the position of a detected single-bit error.
            </p>
        `,

        example: `
            <h2>Step 1: Compare the Check Bits</h2>

            <p>
                The check bits originally stored in Word Stored
                are C4 C2 C1 = 010.
            </p>

            <div class="calculation-box">
                <p><b>Stored Check Bits</b></p>
                C4 C2 C1<br>
                0 1 0
            </div>

            <p>
                After using the received data bits to recalculate
                the check bits, we get C4' C2' C1' = 100.
            </p>

            <div class="calculation-box">
                <p><b>Recalculated Check Bits</b></p>
                C4' C2' C1'<br>
                1 0 0
            </div>

            <h2>Step 2: Calculate Syndrome</h2>

            <p>
                Compare the stored and recalculated check bits
                using XOR.
            </p>

            <div class="calculation-box">
                C4 = 0 XOR 1 = 1<br>
                C2 = 1 XOR 0 = 1<br>
                C1 = 0 XOR 0 = 0
            </div>

            <p>Arrange the results in C4 C2 C1 order.</p>

            <div class="calculation-box">
                <b>Syndrome = 110</b>
            </div>

            <h2>Step 3: Convert to Decimal</h2>

            <div class="calculation-box">
                110<sub>2</sub><br>
                = (1 × 4) + (1 × 2) + (0 × 1)<br>
                = 4 + 2 + 0<br>
                = 6
            </div>

            <p>
                Therefore, the error is located at
                bit position 6.
            </p>

            <h2>Step 4: Identify the Error Position</h2>

            <p>
                The syndrome obtained is 110.
                Convert the binary syndrome into decimal
                to identify the error position.
            </p>

            <div class="calculation-box">
                Syndrome = 110<sub>2</sub><br><br>

                = (1 × 4) + (1 × 2) + (0 × 1)<br><br>

                = 4 + 2 + 0<br><br>

                <b>Error Position = 6</b>
            </div>

            <p>
                Therefore, the error is located at bit position 6,
                counting from the right side of the received word.
            </p>

            <div class="calculation-box">

                <p><b>Word Fetched</b></p>

                <div class="bit-table">
                    <div>1</div>
                    <div>1</div>
                    <div>1</div>
                    <div>0</div>
                    <div>0</div>
                    <div>1</div>
                    <div>0</div>
                </div>

                <p><b>Bit Positions</b></p>

                <div class="bit-table bit-names">
                    <div>7</div>
                    <div>6</div>
                    <div>5</div>
                    <div>4</div>
                    <div>3</div>
                    <div>2</div>
                    <div>1</div>
                </div>

            </div>

            <div class="calculation-box">
                <b>Error detected at position 6!</b>
            </div>

            <p class="correct">
                ✓ The error position has been successfully identified!
            </p>
        `,
    },

}


/* ==========================================
   OPEN CHAPTER
========================================== */

function openLesson(number) {

    currentChapter = number;

    const lesson = lessons[number];

    document.getElementById("chapterMenu").style.display = "none";
    document.getElementById("lessonArea").style.display = "block";

    document.getElementById("lessonNumber").textContent =
        "CHAPTER 0" + number;

    document.getElementById("lessonTitle").textContent =
        lesson.title;

    showLessonPart("learn");

    const button = document.getElementById("completeButton");

    button.disabled = completedChapters.includes(number);

    button.textContent = button.disabled
        ? "CHAPTER COMPLETED ✓"
        : "COMPLETE CHAPTER ✓";

    window.scrollTo(0, 0);
}


/* ==========================================
   LESSON TABS
========================================== */

function showLessonPart(part) {

    const lesson = lessons[currentChapter];

    const area = document.getElementById("lessonText");

    let content = "";

    if (part === "learn") {
        content = lesson.learn;
    }

    else if (part === "example") {
        content = lesson.example;
    }

    else if (part === "practice") {

        content = `
            <h2>YOUR TURN, PLAYER!</h2>

            <p>${lesson.question}</p>

            <input
                type="text"
                id="practiceAnswer"
                placeholder="Enter your answer"
                autocomplete="off"
            >

            <button onclick="checkAnswer()">
                CHECK ANSWER
            </button>

            <p id="feedback"></p>
        `;
    }

    area.innerHTML = `

        <div class="lesson-tabs">

            <button onclick="showLessonPart('learn')">
                LEARN
            </button>

            <button onclick="showLessonPart('example')">
                WORKED EXAMPLE
            </button>

            <button onclick="showLessonPart('practice')">
                PRACTICE
            </button>

        </div>

        <div id="lessonPart">
            ${content}
        </div>

    `;
}


/* ==========================================
   CHECK PRACTICE ANSWER
========================================== */

function checkAnswer() {

    const input = document.getElementById("practiceAnswer");
    const feedback = document.getElementById("feedback");

    const userAnswer = input.value.trim().toUpperCase();

    const correctAnswer = lessons[currentChapter]
        .answer.toUpperCase();

    if (userAnswer === correctAnswer) {

        feedback.textContent =
            "CORRECT! WELL DONE! ✓";

        feedback.className = "correct";

    } else {

        feedback.textContent =
            "NOT QUITE! TRY AGAIN.";

        feedback.className = "wrong";

    }
}


/* ==========================================
   RETURN TO CHAPTER MENU
========================================== */

function showChapterMenu() {

    document.getElementById("lessonArea").style.display = "none";

    document.getElementById("chapterMenu").style.display = "grid";

    window.scrollTo(0, 0);
}


/* ==========================================
   COMPLETE CHAPTER
========================================== */

function completeLesson() {

    if (!completedChapters.includes(currentChapter)) {
        completedChapters.push(currentChapter);
    }

    updateProgress();

    const button = document.getElementById("completeButton");

    button.textContent = "CHAPTER COMPLETED ✓";
    button.disabled = true;
}


/* ==========================================
   UPDATE PROGRESS
========================================== */

function updateProgress() {

    const completed = completedChapters.length;

    const percentage = (completed / 5) * 100;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        completed + " / 5 COMPLETED";
}