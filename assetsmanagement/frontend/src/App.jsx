
import { useState, useEffect } from 'react';
import './App.css';
import {
  getAllAssets,
  createAsset,
  deleteAsset,
  getAssetById,
  updateAsset
} from './services/assetService';

function App() {
  const [assets, setAssets] = useState([]);
  const [activePage, setActivePage] = useState('Dashboard');
  
  const [assetName, setAssetName] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('AVAILABLE');
  const [serialNumber, setSerialNumber] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [price, setPrice] = useState('');
  const [searchId, setSearchId] = useState('');
  const [searchedAsset, setSearchedAsset] = useState(null);
  const [updateId, setUpdateId] = useState('');
  const [assetToUpdate, setAssetToUpdate] = useState(null);
  
  const handleAddAsset = async () => {
    const asset = {
      assetName,
      serialNumber,
      category,
      purchaseDate,
      price,
      status
    };

    try {
      await createAsset(asset);
	  const response = await getAllAssets();
	  console.log('Updated assets:', response.data);
	  setAssets(response.data);
      alert('Asset added successfully!');
    } catch (error) {
      console.error('Error adding asset:', error);
      alert('Failed to add asset.');
    }
  };
  
  const handleDeleteAsset = async (assetid) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this asset?'
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteAsset(assetid);

      const response = await getAllAssets();
      setAssets(response.data);

      alert('Asset deleted successfully!');
    } catch (error) {
      console.error('Error deleting asset:', error);
      alert('Failed to delete asset.');
    }
  };
  
  const handleSearchAsset = async () => {
    try {
      const response = await getAssetById(searchId);
      setSearchedAsset(response.data);
    } catch (error) {
      console.error('Error searching asset:', error);
      setSearchedAsset(null);
      alert('Asset not found!');
    }
  };
  
  const handleFindAssetForUpdate = async () => {
    try {
      const response = await getAssetById(updateId);
      setAssetToUpdate(response.data);
    } catch (error) {
      console.error('Error finding asset:', error);
      setAssetToUpdate(null);
      alert('Asset not found!');
    }
  };
  
  const handleUpdateAsset = async () => {
    try {
      await updateAsset(updateId, assetToUpdate);

      const response = await getAllAssets();
      setAssets(response.data);

      alert('Asset updated successfully!');
    } catch (error) {
      console.error('Error updating asset:', error);
      alert('Failed to update asset.');
    }
  };

  useEffect(() => {
    getAllAssets()
      .then((response) => {
        setAssets(response.data);
      })
      .catch((error) => {
        console.error('Error fetching assets:', error);
      });
  }, []);

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>AssetFlow</h2>

		<nav>
		  <button
		    className={activePage === 'Dashboard' ? 'nav-item active' : 'nav-item'}
		    onClick={() => setActivePage('Dashboard')}
		  >
		    Dashboard
		  </button>

		  <button
		    className={activePage === 'View Assets' ? 'nav-item active' : 'nav-item'}
		    onClick={() => setActivePage('View Assets')}
		  >
		    View Assets
		  </button>

		  <button
		    className={activePage === 'Add Asset' ? 'nav-item active' : 'nav-item'}
		    onClick={() => setActivePage('Add Asset')}
		  >
		    Add Asset
		  </button>

		  <button
		    className={activePage === 'Search Asset' ? 'nav-item active' : 'nav-item'}
		    onClick={() => setActivePage('Search Asset')}
		  >
		    Search Asset
		  </button>

		  <button
		    className={activePage === 'Update Asset' ? 'nav-item active' : 'nav-item'}
		    onClick={() => setActivePage('Update Asset')}
		  >
		    Update Asset
		  </button>
		</nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>Asset Management</h2>
          <span>Admin</span>
        </header>

        <section className="dashboard">
          <h1>{activePage}</h1>
          <p>Welcome to your Asset Management System.</p>

          {/* Dashboard statistics */}
          {activePage === 'Dashboard' && (
            <div className="stats-container">
              <div className="stat-card">
                <h3>Total Assets</h3>
                <p className="stat-number">{assets.length}</p>
              </div>

              <div className="stat-card">
                <h3>Available</h3>
                <p className="stat-number">
                  {assets.filter(
                    (asset) => asset.status === 'AVAILABLE'
                  ).length}
                </p>
              </div>

              <div className="stat-card">
                <h3>Maintenance</h3>
                <p className="stat-number">
                  {assets.filter(
                    (asset) => asset.status === 'MAINTENANCE'
                  ).length}
                </p>
              </div>

              <div className="stat-card">
                <h3>Assigned</h3>
                <p className="stat-number">
                  {assets.filter(
                    (asset) => asset.status === 'ASSIGNED'
                  ).length}
                </p>
              </div>
            </div>
          )}

          {/* View Assets page */}
          {activePage === 'View Assets' && (
            <>
              <h2>All Assets</h2>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Asset ID</th>
                      <th>Asset Name</th>
                      <th>Category</th>
					  <th>Purchase Date</th>
					  <th>Price</th>
                      <th>Status</th>
					  <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {assets.map((asset) => (
                      <tr key={asset.assetid}>
                        <td>{asset.assetid}</td>
                        <td>{asset.assetName}</td>
                        <td>{asset.category}</td>
						<td>{asset.purchaseDate}</td>
						<td>{asset.price}</td>
                        <td>{asset.status}</td>
						<td>
						  <button
						    type="button"
						    onClick={() => handleDeleteAsset(asset.assetid)}
						  >
						    Delete
						  </button>
						</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
		  
		  {activePage === 'Add Asset' && (
		    <div className="add-asset-form">
		      <h2>Add New Asset</h2>

		      <p>Asset Name</p>
			  <input
			    type="text"
			    placeholder="Enter asset name"
			    value={assetName}
			    onChange={(e) => setAssetName(e.target.value)}
			  />
			  
			  <p>Serial Number</p>
			  <input
			    type="text"
			    placeholder="Enter serial number"
			    value={serialNumber}
			    onChange={(e) => setSerialNumber(e.target.value)}
			  />

		      <p>Category</p>
			  <input
			    type="text"
			    placeholder="Enter category"
			    value={category}
			    onChange={(e) => setCategory(e.target.value)}
			  />
			  
			  <p>Purchase Date</p>
			  <input
			    type="date"
			    value={purchaseDate}
			    onChange={(e) => setPurchaseDate(e.target.value)}
			  />
			  
			  <p>Price</p>
			  <input
			    type="number"
			    placeholder="Enter price"
			    value={price}
			    onChange={(e) => setPrice(e.target.value)}
			  />

		      <p>Status</p>
			  <select
			    value={status}
			    onChange={(e) => setStatus(e.target.value)}
			  >
			    <option value="AVAILABLE">Available</option>
			    <option value="ASSIGNED">Assigned</option>
			    <option value="MAINTENANCE">Maintenance</option>
			  </select>

			  <button type="button" onClick={handleAddAsset}>
			    Save Asset
			  </button>
		    </div>
		  )}
		  
		  {activePage === 'Search Asset' && (
		    <div className="add-asset-form">
		      <h2>Search Asset</h2>

		      <p>Asset ID</p>
		      <input
		        type="number"
		        placeholder="Enter asset ID"
		        value={searchId}
		        onChange={(e) => setSearchId(e.target.value)}
		      />

		      <button type="button" onClick={handleSearchAsset}>
		        Search
		      </button>
			  
			  {searchedAsset && (
			    <div className="stat-card">
			      <h2>Asset Details</h2>

			      <p>Asset ID: {searchedAsset.assetid}</p>
			      <p>Asset Name: {searchedAsset.assetName}</p>
			      <p>Serial Number: {searchedAsset.serialNumber}</p>
			      <p>Category: {searchedAsset.category}</p>
			      <p>Purchase Date: {searchedAsset.purchaseDate}</p>
			      <p>Price: {searchedAsset.price}</p>
			      <p>Status: {searchedAsset.status}</p>
			    </div>
			  )}
		    </div>
		  )}
		  
		  {activePage === 'Update Asset' && (
		    <div className="add-asset-form">
		      <h2>Update Asset</h2>

		      <p>Enter Asset ID</p>
		      <input
		        type="number"
		        placeholder="Enter asset ID"
		        value={updateId}
		        onChange={(e) => setUpdateId(e.target.value)}
		      />

		      <button
		        type="button"
		        onClick={handleFindAssetForUpdate}
		      >
		        Find Asset
		      </button>
			  {assetToUpdate && (
			    <div>
			      <h3>Edit Asset Details</h3>

			      <p>Asset Name</p>
			      <input
			        type="text"
			        value={assetToUpdate.assetName}
			        onChange={(e) =>
			          setAssetToUpdate({
			            ...assetToUpdate,
			            assetName: e.target.value
			          })
			        }
			      />

			      <p>Serial Number</p>
			      <input
			        type="text"
			        value={assetToUpdate.serialNumber}
			        onChange={(e) =>
			          setAssetToUpdate({
			            ...assetToUpdate,
			            serialNumber: e.target.value
			          })
			        }
			      />
				  <p>Category</p>
				  <input
				    type="text"
				    value={assetToUpdate.category}
				    onChange={(e) =>
				      setAssetToUpdate({
				        ...assetToUpdate,
				        category: e.target.value
				      })
				    }
				  />

				  <p>Purchase Date</p>
				  <input
				    type="date"
				    value={assetToUpdate.purchaseDate}
				    onChange={(e) =>
				      setAssetToUpdate({
				        ...assetToUpdate,
				        purchaseDate: e.target.value
				      })
				    }
				  />
				  <p>Price</p>
				  <input
				    type="number"
				    value={assetToUpdate.price}
				    onChange={(e) =>
				      setAssetToUpdate({
				        ...assetToUpdate,
				        price: e.target.value
				      })
				    }
				  />
				  <p>Status</p>
				  <select
				    value={assetToUpdate.status}
				    onChange={(e) =>
				      setAssetToUpdate({
				        ...assetToUpdate,
				        status: e.target.value
				      })
				    }
				  >
				    <option value="AVAILABLE">Available</option>
				    <option value="ASSIGNED">Assigned</option>
				    <option value="MAINTENANCE">Maintenance</option>
				  </select>
				  <button
				    type="button"
				    onClick={handleUpdateAsset}
				  >
				    Update Asset
				  </button>
			    </div>
			  )}
		    </div>
		  )}
        </section>
		
      </main>
    </div>
  );
}

export default App;
