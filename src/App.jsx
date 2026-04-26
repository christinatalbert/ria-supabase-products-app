import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'
import ProductCard from './ProductCard'
import Login from './Login'

function App() {
  const [products, setProducts] = useState([])
  const [user, setUser] = useState(null)

  const [newName, setNewName] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newPrice, setNewPrice] = useState('')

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
    const { data } = await supabase.from('products').select('*')
    if (data) setProducts(data)
  }

  async function addProduct() {
    if (!newName || !newPrice) return

    await supabase.from('products').insert([
      {
        name: newName,
        description: newDesc,
        price: Number(newPrice),
      },
    ])

    setNewName('')
    setNewDesc('')
    setNewPrice('')
    fetchProducts()
  }

  async function updatePrice(id) {
    const product = products.find((p) => p.id === id)

    await supabase
      .from('products')
      .update({ price: product.price + 5 })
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
  }

  if (!user) {
    return <Login />
  }

  return (
    <div>
      {/* HEADER */}
      <div className="header">
        <h1>Products Dashboard</h1>
        <p>Manage your inventory with Supabase</p>
      </div>

      {/* PROFILE */}
      <div className="section profile-card">
        <h2>Profile</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>User ID:</strong> {user.id}</p>
        <button onClick={logout}>Logout</button>
      </div>

      {/* ADD PRODUCT */}
      <div className="section">
        <h2>Add Product</h2>

        <div className="form-row">
          <input
            placeholder="Product name"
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

          <button onClick={addProduct}>Add</button>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="section">
        <h2>Products</h2>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              updatePrice={updatePrice}
              deleteProduct={deleteProduct}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
