
# Loan EMI Calculator

## Project Overview
A simple Loan EMI Calculator built using React and TypeScript. It helps users calculate their monthly EMI, total interest, and total payment based on the loan amount, annual interest rate, and loan tenure.

## Technologies Used
- React
- TypeScript
- CSS

## Features
- Enter loan amount, annual interest rate, and loan tenure.
- Calculate monthly EMI.
- Display total interest payable.
- Display total payment.
- Input validation with error messages.
- Supports zero interest rates.
- Supports decimal values and large loan amounts.
- Displays currency in Indian Rupees (INR).

## EMI Calculation Formula

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:
- P = Principal loan amount
- R = Monthly interest rate (annual rate / 12 / 100)
- N = Total number of monthly instalments

For zero interest rates:

EMI = Principal Amount / Number of Months

## Input Validation
- Loan amount must be greater than zero.
- Interest rate cannot be negative.
- Loan tenure must be greater than zero.
- All fields are required.
- Invalid inputs display appropriate error messages.

## Testing

The following test scenarios were checked:

| No. | Test Scenario | Expected Result | Status |
|---|---|---|---|
| 1 | Valid input values | Correct EMI and interest | PASS |
| 2 | All fields empty | Display validation error | PASS |
| 3 | Zero loan amount | Display validation error | PASS |
| 4 | Negative interest rate | Display validation error | PASS |
| 5 | Negative loan tenure | Display validation error | PASS |
| 6 | Zero interest rate | Calculate EMI without interest | PASS |
| 7 | Decimal loan amount and interest rate | Accept decimal values | PASS |
| 8 | Large loan amount | Calculate without errors | PASS |
| 9 | Decimal loan tenure | Calculate for fractional years | PASS |
| 10 | Very small loan amount | Display valid positive results | PASS |
| 11 | One required field empty | Display validation error | PASS |

## How to Run the Project

1. Clone or download the repository.
2. Install dependencies:

   npm install

3. Start the development server:

   npm run dev

4. Open the local URL displayed in the terminal.

## Project Repository

https://github.com/Gangal2002/loan-emi-calculator

## Live Demo

Try the Loan EMI Calculator here:

[Open Loan EMI Calculator – Live Website](https://loan-emi-calculator-xvg1.vercel.app)

Live Demo (CodeSandbox):
https://codesandbox.io/p/devbox/loan-emi-calculator-forked-fy2mmm?workspaceId=ws_5VcQ63kVaAeKmWiTrk3YMp
