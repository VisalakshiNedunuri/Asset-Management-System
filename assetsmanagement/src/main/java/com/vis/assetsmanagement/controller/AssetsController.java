package com.vis.assetsmanagement.controller;

import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vis.assetsmanagement.model.Assets;
import com.vis.assetsmanagement.service.AssetsService;


//http://localhost:9999/asset/create
//http://localhost:9999/asset/getAssets
//http://localhost:9999/asset/getAsset/{assetid}
//http://localhost:9999/asset/getAsset/category/{category}
//http://localhost:9999/asset/update/{assetid}
//http://localhost:9999/asset/delete/{assetid}

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/asset")
public class AssetsController {
	
	@Autowired
	AssetsService assetsService;
	
	
	@PostMapping("/create")
	Assets createAsset(@RequestBody Assets assets) {
		return assetsService.createAsset(assets);
		
	}
	
	@GetMapping("/getAssets")
	List<Assets> getAllAssets(){
		return assetsService.getAllAssets();
	}
	
	@GetMapping("/getAsset/{assetid}")
	Assets getAsset(@PathVariable Long assetid ) {
		return assetsService.getAsset(assetid);
	}
	
	@GetMapping("/getAsset/category/{category}")
	List<Assets> getAsset(@PathVariable String category){
		return assetsService.getAsset(category);
	}
	
	@PutMapping("/update/{assetid}")
	Assets updateAsset(@RequestBody  Assets assets ,@PathVariable Long assetid ) {
		return assetsService.updateAsset(assets,assetid);
	}
	
	@DeleteMapping("/delete/{assetid}")
	String deleteAsset(@PathVariable Long assetid) {
		assetsService.deleteAsset(assetid);
		return "Asset with id "+assetid+" Deleted Succesfully";
	}
	
	

}
