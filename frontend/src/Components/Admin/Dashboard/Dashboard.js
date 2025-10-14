import React, { useEffect, useState } from 'react'
import './Dashboard.css'
import { getDashBoard, getproducs } from '../../../Services/AdminApi';

const Dashboard = () => {

    const [stats, setStats] = useState({
        totalUsers: 0,
        Products: 0,
    });

    const [productList, setproductList] = useState([]);
    const [loading, setLoading] = useState(true);


    const fetchProductList = async () => {
        try {
            const response = await getproducs();
            let products = [];
            if (response && response.products) {
                // setproductList(response.products);
                products = response.products
            } else if (Array.isArray(response)) {
                // setproductList(response);
                products = response
            } else {
                console.error('Product list not available :', response);
            }

            let Latestproduct = products.slice(-6).reverse();
            setproductList(Latestproduct)
        } catch (error) {
            console.error('Error fetching post list:', error.message);

        }
    };



    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashBoard();
                setStats(data);
            } catch (error) {
                console.error("Error loading dashboard stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
        fetchProductList();
    }, []);

    if (loading) {
        return <div className="loading">Loading dashboard...</div>;
    }


    return (
        <div>
            <div className="dashboard-container">
                <div className="dashboard-cards">
                    <div className="card">
                        <h3>Shop With Zosh</h3>
                        <p>Congratulations 🏆</p>
                        <h2>420.8k</h2>
                        <button className="btn">VIEW SALES</button>
                    </div>

                    <div className="card">
                        <h3>Monthly Overview</h3>
                        <p>Total 48.5% growth 😎 this month</p>
                        <div className="overview-stats">
                            <div className="overview-item">
                                <div className="icon sales">💰</div>
                                <span>Sales</span>
                                <h4>245K</h4>
                            </div>
                            <div className="overview-item">
                                <div className="icon customers">👥</div>
                                <span>Customers</span>
                                <h4>{stats.totalUsers}</h4>
                            </div>
                            <div className="overview-item">
                                <div className="icon products">📦</div>
                                <span>Products</span>
                                <h4>{stats.Products}</h4>
                            </div>
                            <div className="overview-item">
                                <div className="icon revenue">💵</div>
                                <span>Revenue</span>
                                <h4>88K</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="recent-section">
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

                    <div className="recent-card">
                        <h3>Recent Products</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {productList.map((product, index) => (
                                    <tr key={index}>
                                        <td><img src={product.imageUrl} alt="" /></td>
                                        <td>{product.brand}</td>
                                        <td>{product.topCategory}</td>
                                        <td>₹{product.price}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <button>View all</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard