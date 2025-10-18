var choice = prompt("Welcome to Perimeter calculator. \n Please Enter your choice. \n1 Perimeter of a Rectangle. \n2 Perimeter of a triangle. \n3 Perimeter of a Circle. \n4 Perimeter of a square");

if (choice == '1') {
    var l = prompt('Enter the length')
    var b = prompt('Enter the breadth')
    var result = 2 *(Number(l)  + Number(b))
    alert('the Perimeter of the rectangle is ' + result)
}

if (choice == '2') {
    var h = prompt('Enter the Side 1')
    var b = prompt('Enter the Side 2')
    var c = prompt('Enter the Side 3')
    var result = Number(h) + Number(b) + Number(c)
    alert('the Perimeter of the triangle is ' + result)
}

if (choice == '3') {
    var l = prompt('Enter the radius')
    var result = Number(l) * 3.14 * 2
    alert('the Perimeter of the Circle is ' + result)
}

if (choice == '4') {
    var b = prompt('Enter the Side')
    var result = Number(b) * 4
    alert('The Perimeter of the Square is ' + result)
}