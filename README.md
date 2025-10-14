# Virtual Soccer Betting Calculator

A React Native mobile application for calculating potential returns on virtual soccer bets.

## Features

- **Stake Input**: Enter the amount you want to bet
- **Odds Input**: Enter decimal odds (e.g., 2.5 means $2.50 return for every $1 bet)
- **Calculation**: Automatically calculates:
  - Potential Return (total amount you'll receive if you win)
  - Profit (net gain after subtracting your stake)
- **Error Handling**: Validates inputs and shows error messages for invalid entries
- **Clear Function**: Reset all inputs and results with one tap
- **User Guide**: Built-in instructions on how to use the calculator

## How It Works

The calculator uses the formula:
- **Potential Return** = Stake × Odds
- **Profit** = Potential Return - Stake

For example:
- If you bet $10 at odds of 2.5:
  - Potential Return = $10 × 2.5 = $25.00
  - Profit = $25.00 - $10.00 = $15.00

## Usage

1. Enter your stake amount (how much you want to bet)
2. Enter the decimal odds
3. Tap "Calculate" to see your potential returns
4. Tap "Clear" to start a new calculation

## Technical Details

- Built with React Native
- Uses React Navigation for screen management
- Responsive design with SafeAreaView for device compatibility
- Input validation to prevent calculation errors
