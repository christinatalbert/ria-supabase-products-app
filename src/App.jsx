import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'
import Login from './Login'

function App() {
  const [products, setProducts] = useState([])
  const [user, setUser] = useState(null)
  const [page, setPage] = useState('home')
  const [showLogin, setShowLogin] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newPrice, setNewPrice] = useState('')
  const [newCategory, setNewCategory] = useState('')
  const [newStock, setNewStock] = useState('')

  useEffect(() => {
    getUser()
    fetchProducts()

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  async function getUser() {
    const { data } = await supabase.auth.getUser()
    setUser(data?.user || null)
  }

  async function fetchProducts() {
    const { data } = await supabase.from('products').select('*').order('name')
    if (data) setProducts(data)
  }

  async function addProduct() {
    if (!newName || !newPrice) return

    await supabase.from('products').insert([
      {
        name: newName,
        description: newDesc,
        price: Number(newPrice),
        category: newCategory,
        stock_quantity: Number(newStock),
      },
    ])

    setNewName('')
    setNewDesc('')
    setNewPrice('')
    setNewCategory('')
    setNewStock('')
    fetchProducts()
  }

  async function restockItem(id) {
    const product = products.find((p) => p.id === id)

    await supabase
      .from('products')
      .update({ stock_quantity: Number(product.stock_quantity) + 1 })
      .eq('id', id)

    fetchProducts()
  }

  async function deleteProduct(id) {
    await supabase.from('products').delete().eq('id', id)
    fetchProducts()
  }

  async function logout() {
    await supabase.auth.signOut()
    setUser(null)
    setShowLogin(false)
    setPage('home')
  }

  function addToCart() {
    setCartCount(cartCount + 1)
  }

  if (!user && showLogin) {
    return (
      <div className="container">
        <div className="login-card">
          <h1>Closet Edit</h1>
          <p>Sign in to shop and manage your fashion collection.</p>
          <Login />
          <button className="secondary-btn" onClick={() => setShowLogin(false)}>
            Back Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <nav className="navbar">
        <h2>Closet Edit</h2>

        <div className="nav-links">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('shop')}>Shop</button>

          {user && <button onClick={() => setPage('account')}>Account</button>}
          {user && <button onClick={() => setPage('admin')}>Admin</button>}

          {!user ? (
            <button className="gold-btn" onClick={() => setShowLogin(true)}>
              Login
            </button>
          ) : (
            <button className="gold-btn" onClick={logout}>
              Logout
            </button>
          )}
        </div>
      </nav>

      {page === 'home' && (
        <section className="hero">
          <p className="eyebrow">Fashion store app</p>
          <h1>Closet Edit</h1>
          <p>
            A simple fashion store built with React and Supabase. Browse the collection,
            manage inventory, and keep product details organized.
          </p>

          <div className="hero-buttons">
            <button onClick={() => setPage('shop')}>Shop Collection</button>
            {!user && (
              <button className="secondary-btn" onClick={() => setShowLogin(true)}>
                Sign In
              </button>
            )}
          </div>
        </section>
      )}

      {page === 'shop' && (
        <section className="section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Customer view</p>
              <h2>Shop the Collection</h2>
              <p>Browse fashion items pulled directly from the Supabase database.</p>
            </div>

            <div className="cart-badge">Cart: {cartCount}</div>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                {product.image_url && (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="product-image"
                  />
                )}

                <p className="category">{product.category}</p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="product-bottom">
                  <p className="price">${product.price}</p>
                  <p className="stock">Stock: {product.stock_quantity}</p>
                </div>

                <button onClick={addToCart}>Add to Cart</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === 'account' && user && (
        <section className="section profile-card">
          <p className="eyebrow">User profile</p>
          <h2>My Account</h2>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>User ID:</strong> {user.id}</p>
          <p><strong>Cart Items:</strong> {cartCount}</p>
          <button onClick={logout}>Logout</button>
        </section>
      )}

      {page === 'admin' && user && (
        <>
          <section className="section">
            <p className="eyebrow">Admin view</p>
            <h2>Inventory Manager</h2>
            <p>Add new items, restock products, or remove items from the collection.</p>

            <div className="form-row">
              <input
                placeholder="Item name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />

              <input
                placeholder="Description"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />

              <input
                placeholder="Price"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
              />

              <input
                placeholder="Category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />

              <input
                placeholder="Stock"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
              />

              <button onClick={addProduct}>Add Item</button>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Inventory control</p>
                <h2>Manage Collection</h2>
              </div>
            </div>

            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="product-image"
                    />
                  )}

                  <p className="category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="product-bottom">
                    <p className="price">${product.price}</p>
                    <p className="stock">Stock: {product.stock_quantity}</p>
                  </div>

                  <button onClick={() => restockItem(product.id)}>
                    Restock +1
                  </button>

                  <button className="danger-btn" onClick={() => deleteProduct(product.id)}>
                    Remove Item
                  </button>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

export default App