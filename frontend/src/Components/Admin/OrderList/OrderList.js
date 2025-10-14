import React from 'react'

const OrderList = () => {
  return (
    <div>
        <div className="recent-card">
          <h3>Recent Orders</h3>
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>ID</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            {/* <tbody>
              {recentOrders.map((order, index) => (
                <tr key={index}>
                  <td><img src={order.image} alt={order.title} /></td>
                  <td>{order.title}</td>
                  <td>{order.id}</td>
                  <td>₹{order.price}</td>
                  <td className={`status ${order.status.toLowerCase()}`}>{order.status}</td>
                </tr>
              ))}
            </tbody> */}
          </table>
        </div>
    </div>
  )
}

export default OrderList