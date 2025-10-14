import React from 'react'
import './AdminRegister.css'

const AdminRegister = () => {
  return (
    <div>
       <div class="form-container">
    <form>
      <div class="form-group">
        <label for="price">Price</label>
        <input type="text" id="price" value="799"/>
      </div>

      <div class="form-group">
        <label for="category">Top Level Category</label>
        <select id="category">
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
        </select>
      </div>

      <div class="form-group">
        <label for="desc">Description</label>
        <textarea id="desc"></textarea>
      </div>
    </form>
  </div>
    </div>
  )
}

export default AdminRegister