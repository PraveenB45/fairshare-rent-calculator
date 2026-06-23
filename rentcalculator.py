rent =int(input ("Please enter the flat rent  = "))
food = int(input("enter the food you ordered = "))
electricity_spent = int(input("enter the total of electricity spent = "))
charge_per_unit = int(input("enter the charge per unit of electricity = "))
persons = int(input("enter the number of persons living in flat = "))

total_bill = electricity_spent * charge_per_unit

output = (rent + food + total_bill) / persons
print("Each person has to pay:", output)