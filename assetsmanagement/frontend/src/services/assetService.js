
import axios from 'axios';

const API_URL = 'http://localhost:9999/asset';

export const getAllAssets = () => {
  return axios.get(`${API_URL}/getAssets`);
};

export const createAsset = (asset) => {
  return axios.post(`${API_URL}/create`, asset);
};

export const deleteAsset = (assetid) => {
  return axios.delete(`${API_URL}/delete/${assetid}`);
};

export const getAssetById = (assetid) => {
  return axios.get(`${API_URL}/getAsset/${assetid}`);
};

export const updateAsset = (assetid, asset) => {
  return axios.put(`${API_URL}/update/${assetid}`, asset);
};