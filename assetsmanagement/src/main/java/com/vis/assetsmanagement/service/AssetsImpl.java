package com.vis.assetsmanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vis.assetsmanagement.model.Assets;
import com.vis.assetsmanagement.repository.AssetsRepo;

@Service
public class AssetsImpl implements AssetsService {
	
	@Autowired
	AssetsRepo assetsRepo;

	@Override
	public Assets createAsset(Assets assets) {
		// TODO Auto-generated method stub
		return assetsRepo.save(assets);
	}

	@Override
	public List<Assets> getAllAssets() {
		// TODO Auto-generated method stub
		return assetsRepo.findAll();
	}

	@Override
	public Assets getAsset(Long assetid) {
		// TODO Auto-generated method stub
		return assetsRepo.findById(assetid).get();
	}

	@Override
	public List<Assets> getAsset(String category) {
		// TODO Auto-generated method stub
		return assetsRepo.findByCategory(category);
	}

	@Override
	public Assets updateAsset(Assets asset, Long assetid) {
		
		Assets dbAssets=getAsset(assetid);
		
		dbAssets.setAssetName(asset.getAssetName());
		dbAssets.setSerialNumber(asset.getSerialNumber());
		dbAssets.setCategory(asset.getCategory());
		dbAssets.setPurchaseDate(asset.getPurchaseDate());
		dbAssets.setPrice(asset.getPrice());
		dbAssets.setStatus(asset.getStatus());
		
		return assetsRepo.save(dbAssets);
	}

	@Override
	public void deleteAsset(Long assetid) {
	   assetsRepo.deleteById(assetid);
		
	}
	
	
}
