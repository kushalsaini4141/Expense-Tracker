# README.md

# Expense Tracker

A simple Expense Tracker application built with Vanilla JavaScript that helps users manage their balance, record income and expenses, and track financial transactions. Data is stored using Local Storage to maintain persistence across page refreshes.

## Features

### Add Initial Balance

* Set an initial account balance.
* Balance is stored in Local Storage.

### Add Transactions

Users can add:

* Description
* Amount
* Transaction Type

  * Income
  * Expense

### Automatic Balance Calculation

* Income increases balance.
* Expenses decrease balance.
* Current balance updates automatically.

### Transaction History

* All transactions are displayed in a table.
* History remains available after page refresh.

### Form Validation

Validation is included for:

* Initial Balance
* Description
* Amount
* Transaction Type

### Local Storage Support

Stores:

* Current Balance
* Transaction History

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Local Storage API

## Data Structure

Each transaction is stored as:

```javascript
{
    id: Number,
    description: String,
    amount: Number,
    transactionType: String
}
```

## Local Storage Keys

### Transactions

```javascript
transactions
```

### Balance

```javascript
totalbalance
```

## Application Workflow

1. User sets an initial balance.
2. Transactions are added.
3. Transactions are saved to Local Storage.
4. Balance is recalculated automatically.
5. Transaction history is rendered on the page.
6. Data persists after browser refresh.

## Features Practiced

* DOM Manipulation
* Event Handling
* Form Validation
* Local Storage
* Array Methods
* Dynamic Rendering
* Financial Calculations

## Author

A JavaScript practice project focused on building a real-world finance tracking application using Vanilla JavaScript.
