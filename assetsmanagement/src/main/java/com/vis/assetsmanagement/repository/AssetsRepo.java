package com.vis.assetsmanagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vis.assetsmanagement.model.Assets;

@Repository
public interface AssetsRepo extends JpaRepository<Assets,Long>{
	
	public abstract List<Assets> findByCategory(String category);
	

}
