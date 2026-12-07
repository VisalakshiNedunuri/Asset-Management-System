package com.vis.assetsmanagement.service;

import java.util.List;

import com.vis.assetsmanagement.model.Assets;



public interface AssetsService {
	
	public abstract Assets createAsset(Assets assets);
	
	public abstract List<Assets> getAllAssets();
	
	public abstract Assets getAsset(Long assetid);
	
	public abstract List<Assets> getAsset(String category);
	
	public abstract Assets updateAsset(Assets asset,Long assetid);
	
	public abstract void deleteAsset(Long assetid);
	
	

}
