
/* ==========================================
   HAMMING LAB - HAMMING (7,4) SIMULATOR
   Even parity; input is displayed position 7 to 1
========================================== */

const simulatorForm = document.getElementById("simulatorForm");
const receivedInput = document.getElementById("receivedCode");
const inputError = document.getElementById("inputError");
const results = document.getElementById("results");

const parityGroups = [
    { name: "S1", checkPosition: 1, positions: [1, 3, 5, 7] },
    { name: "S2", checkPosition: 2, positions: [2, 3, 6, 7] },
    { name: "S4", checkPosition: 4, positions: [4, 5, 6, 7] }
];

function getBit(code, position) {
    // Position 1 is the rightmost character of the entered code.
    return Number(code[7 - position]);
}

function xorBits(values) {
    return values.reduce((result, bit) => result ^ bit, 0);
}

function analyseCode(code) {
    // Calculate each parity-check result using even parity.
    const syndromeBits = {};

    parityGroups.forEach(group => {
        const bits = group.positions.map(position => getBit(code, position));
        syndromeBits[group.name] = xorBits(bits);
    });

    // Syndrome is written in S4 S2 S1 order.
    const syndrome = `${syndromeBits.S4}${syndromeBits.S2}${syndromeBits.S1}`;
    const errorPosition = parseInt(syndrome, 2);

    let corrected = code;

    if (errorPosition >= 1 && errorPosition <= 7) {
        const characterIndex = 7 - errorPosition;
        const flippedBit = code[characterIndex] === "0" ? "1" : "0";

        corrected =
            code.slice(0, characterIndex) +
            flippedBit +
            code.slice(characterIndex + 1);
    }

    return { syndromeBits, syndrome, errorPosition, corrected };
}

function showBitGrid(code, errorPosition, correctedCode) {
    const grid = document.getElementById("bitGrid");
    grid.innerHTML = "";

    // Show positions from 7 to 1.
    for (let position = 7; position >= 1; position--) {
        const originalBit = getBit(code, position);
        const cell = document.createElement("div");

        cell.className = "sim-bit-cell";

        if (position === errorPosition) {
            cell.classList.add("error-bit");
        }

        const pos = document.createElement("span");
        pos.className = "bit-position";
        pos.textContent = `POSITION ${position}`;

        const bit = document.createElement("strong");
        bit.className = "bit-value";
        bit.textContent = originalBit;

        const type = document.createElement("span");
        type.className = "bit-type";

        type.textContent = [1, 2, 4].includes(position)
            ? `CHECK C${position}`
            : "DATA";

        cell.append(pos, bit, type);

        if (position === errorPosition) {
            const marker = document.createElement("span");
            marker.className = "error-marker";
            marker.textContent = "ERROR";
            cell.appendChild(marker);
        }

        grid.appendChild(cell);
    }
}

function showParityDetails(code, syndromeBits) {
    const container = document.getElementById("parityDetails");
    container.innerHTML = "";

    // Display checks in syndrome order: S4, S2, S1.
    ["S4", "S2", "S1"].forEach(name => {
        const group = parityGroups.find(item => item.name === name);
        const values = group.positions.map(position => getBit(code, position));

        const detail = document.createElement("div");
        detail.className = "parity-row";

        const title = document.createElement("strong");
        title.textContent =
            `${name} checks positions ${group.positions.join(", ")}`;

        const calculation = document.createElement("span");
        calculation.textContent =
            `${values.join(" XOR ")} = ${syndromeBits[name]}`;

        const result = document.createElement("b");
        result.textContent = syndromeBits[name] === 0
            ? "EVEN PARITY"
            : "ODD PARITY";

        detail.append(title, calculation, result);
        container.appendChild(detail);
    });
}

function showExplanation(code, result) {
    const list = document.getElementById("explanationList");
    list.innerHTML = "";

    const steps = [
        `The received 7-bit word is ${code}.`,

        `Check positions 1, 3, 5 and 7 (S1): the XOR result is ${result.syndromeBits.S1}.`,

        `Check positions 2, 3, 6 and 7 (S2): the XOR result is ${result.syndromeBits.S2}.`,

        `Check positions 4, 5, 6 and 7 (S4): the XOR result is ${result.syndromeBits.S4}.`,

        `Arrange the results as S4 S2 S1 to get syndrome ${result.syndrome}.`
    ];

    if (result.errorPosition === 0) {
        steps.push(
            "The syndrome is 000 (decimal 0), so no single-bit error is indicated."
        );

        steps.push(`The code remains ${result.corrected}.`);

    } else {
        steps.push(
            `Convert ${result.syndrome} from binary to decimal: ` +
            `(${result.syndrome[0]} × 4) + (${result.syndrome[1]} × 2) + ` +
            `(${result.syndrome[2]} × 1) = ${result.errorPosition}.`
        );

        steps.push(
            `The indicated incorrect bit is at position ${result.errorPosition}, ` +
            "counting from the right."
        );

        steps.push(
            `Flip that bit (${getBit(code, result.errorPosition)} to ` +
            `${getBit(result.corrected, result.errorPosition)}) to correct the word.`
        );

        steps.push(`The corrected 7-bit code is ${result.corrected}.`);
    }

    steps.forEach(step => {
        const item = document.createElement("li");
        item.textContent = step;
        list.appendChild(item);
    });
}

function runSimulation(code) {
    const result = analyseCode(code);

    document.getElementById("receivedDisplay").textContent = code;
    document.getElementById("syndromeDisplay").textContent = result.syndrome;

    const positionDisplay = document.getElementById("positionDisplay");
    const correctedCode = document.getElementById("correctedCode");
    const correctionStatus = document.getElementById("correctionStatus");
    const correctionPanel = document.getElementById("correctionPanel");

    if (result.errorPosition === 0) {
        positionDisplay.textContent = "NO ERROR";
        correctedCode.textContent = code;

        correctionStatus.textContent = "✓ No correction needed";
        correctionStatus.className = "no-error";

        correctionPanel.classList.add("no-error-panel");

    } else {
        positionDisplay.textContent = `POSITION ${result.errorPosition}`;
        correctedCode.textContent = result.corrected;

        correctionStatus.textContent =
            `✓ BIT ${result.errorPosition} CORRECTED`;

        correctionStatus.className = "correct-status";

        correctionPanel.classList.remove("no-error-panel");
    }

    showBitGrid(code, result.errorPosition, result.corrected);
    showParityDetails(code, result.syndromeBits);
    showExplanation(code, result);

    results.hidden = false;
    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Validate the input and run the simulator.
simulatorForm.addEventListener("submit", event => {
    event.preventDefault();

    const code = receivedInput.value.trim();

    if (!/^[01]{7}$/.test(code)) {
        inputError.textContent =
            "Invalid input. Please enter exactly 7 binary digits (0 or 1).";

        receivedInput.focus();
        results.hidden = true;
        return;
    }

    inputError.textContent = "";
    runSimulation(code);
});

// Clear the error message when the user types.
receivedInput.addEventListener("input", () => {
    inputError.textContent = "";
});

// Example button.
document.getElementById("exampleButton").addEventListener("click", () => {
    receivedInput.value = "1110010";
    inputError.textContent = "";

    runSimulation("1110010");
});

// Reset button.
document.getElementById("resetButton").addEventListener("click", () => {
    simulatorForm.reset();
    inputError.textContent = "";
    results.hidden = true;

    receivedInput.focus();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
