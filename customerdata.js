function getMostExpensivePurchaseById(customers, customerId) 
{
	// Retreive customer by customerId
	const customer = customers.find(c => c.id === customerId);

	// find most expensive order amount for customer - max will be orders[0] initially
	let maxOrder = customer.orders.reduce((max, order) =>
		max.amount < order.amount ? order : max,
		customer.orders[0]);

	return maxOrder;
}

function getAveragePurchaseAmountById(customers, customerId) 
{
	// Retreive customer by customerId
	const customer = customers.find(c => c.id === customerId);

	// find total amount of the customer's orders - sum will be 0 initially
	let totalAmount = customer.orders.reduce((sum, order) => 
		sum + order.amount,
		0);

	return totalAmount / customer.orders.length;
}

function getAverageItemsPerOrder(customers) 
{
	let totalOrders = 0;
	let totalItems = 0;

	// Get the total amount of orders and item quantity across all customers
	customers.forEach(customer => {
		customer.orders.forEach(order => {
			totalOrders++;
			order.itemLines.forEach(item => 
				totalItems += item.quantity);
		})
	})

	// use floor to round down item average
	return Math.floor(totalItems / totalOrders);
}

const customers = [
	{
		"name": "Customer A",
		"id": 1,
		"email": "customer_a@example.com",
		"orders": 
		[
			{
				"orderId": 101,
				"amount": 250.00,
				"itemLines": [
					{
						"itemId": 1001,
						"quantity": 2
					},
					{
						"itemId": 1002,
						"quantity": 1
					}
				]
			},
			{
				"orderId": 102,
				"amount": 150.50,
				"itemLines": [
					{
						"itemId": 1003,
						"quantity": 1
					},
										{
						"itemId": 1004,
						"quantity": 3
					},
                ]

            },
            {
				"orderId": 103,
				"amount": 25.00,
				"itemLines": [
					{
						"itemId": 1004,
						"quantity": 2
					},
				]
			},
			{
				"orderId": 104,
				"amount": 15.70,
				"itemLines": [
					{
						"itemId": 1005,
						"quantity": 1
					},
					{
						"itemId": 1006,
						"quantity": 1
					},
                ]
            },
        ],
    },
	{
		"name": "Customer B",
		"id": 2,
		"email": "customer_b@example.com",
		"orders": 
		[
			{
				"orderId": 201,
				"amount": 10.00,
				"itemLines": [
					{
						"itemId": 2001,
						"quantity": 1
					},
					{
						"itemId": 2002,
						"quantity": 5
					}
				]
			},
			{
				"orderId": 202,
				"amount": 5.00,
				"itemLines": [
					{
						"itemId": 2003,
						"quantity": 1
					},
										{
						"itemId": 2004,
						"quantity": 1
					},
                ]

            },
        ],
    },
];

let x = getMostExpensivePurchaseById(customers, 1);
let y = getAveragePurchaseAmountById(customers, 2);
let z = getAverageItemsPerOrder(customers);
console.log(x);
console.log(y);
console.log(z);