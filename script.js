const expressionEl = document.getElementById("expression")
const resultEl = document.getElementById("result")
const keys = document.querySelectorAll(".key")

let expression = ""

const normalizeExpression = (value) =>
  value.replace(/×/g, "*").replace(/÷/g, "/")

const safeEvaluate = (value) => {
  if (!value.trim()) return "0"
  try {
    const normalized = normalizeExpression(value)
    const result = Function(`"use strict"; return (${normalized})`)()
    if (Number.isFinite(result)) return `${result}`
    return "Error"
  } catch {
    return "Error"
  }
}

const updateDisplay = () => {
  expressionEl.textContent = expression
  resultEl.textContent = safeEvaluate(expression)
}

const appendValue = (value) => {
  expression += value
  updateDisplay()
}

const clearAll = () => {
  expression = ""
  updateDisplay()
}

const applyPercent = () => {
  if (!expression) return
  const lastNumberMatch = expression.match(/(\d+\.?\d*)$/)
  if (!lastNumberMatch) return
  const number = lastNumberMatch[0]
  const percentValue = `${Number(number) / 100}`
  expression =
    expression.slice(0, expression.length - number.length) + percentValue
  updateDisplay()
}

const evaluateNow = () => {
  const result = safeEvaluate(expression)
  expression = result === "Error" ? "" : result
  expressionEl.textContent = expression
  resultEl.textContent = result === "Error" ? "0" : result
}

keys.forEach((key) => {
  key.addEventListener("click", () => {
    const { value, action } = key.dataset
    if (action === "clear") {
      clearAll()
      return
    }
    if (action === "percent") {
      applyPercent()
      return
    }
    if (action === "equals") {
      evaluateNow()
      return
    }
    if (value) appendValue(value)
  })
})

updateDisplay()
