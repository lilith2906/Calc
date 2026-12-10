# Ex.06 Design of a Standard Calculator
## Date: 10/12/2026

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator</title>

    <link rel="stylesheet" href="{% static 'style.css' %}">
    <script src="{% static 'script.js' %}" defer></script>
</head>
<body>

    <div class="calculator-container">

        <div class="calculator">

            <div class="calculator-header">
                <h1>Calculator</h1>
                <p>Simple & Smart Calculation</p>
            </div>

            <input type="text" id="display" value="0" readonly>

            <div class="buttons">

                <button class="clear" data-action="clear">AC</button>
                <button class="delete" data-action="delete">DEL</button>
                <button class="operator" data-action="percent">%</button>
                <button class="operator" data-value="/">÷</button>

                <button data-value="7">7</button>
                <button data-value="8">8</button>
                <button data-value="9">9</button>
                <button class="operator" data-value="*">×</button>

                <button data-value="4">4</button>
                <button data-value="5">5</button>
                <button data-value="6">6</button>
                <button class="operator" data-value="-">−</button>

                <button data-value="1">1</button>
                <button data-value="2">2</button>
                <button data-value="3">3</button>
                <button class="operator" data-value="+">+</button>

                <button data-action="decimal">.</button>
                <button data-value="0">0</button>
                <button class="operator equal" data-action="calculate">=</button>

            </div>

            <div class="footer">
                POWERED BY JAVASCRIPT
            </div>

        </div>

    </div>

</body>
</html>
## OUTPUT:
<img width="1236" height="753" alt="Screenshot 2026-12-07 172102" src="https://github.com/user-attachments/assets/2a164190-09b5-4122-8702-130b5cf33be5" />

## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
