package com.stackroute.bankapp.repository.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stackroute.bankapp.model.UserProfile;
import com.stackroute.bankapp.repository.UserRepo;

@Service
public class AuthorizeService {
	
	
	@Autowired
	UserRepo repo;
	
	
	public UserProfile addUser(UserProfile profile)
	{
		return repo.save(profile);
	}
	
	public boolean validateUser(UserProfile profile)
	{
		
	Optional<UserProfile> optionaluser=	repo.findByEmailIdAndPassword(profile.getEmailId(),profile.getPassword());
	
	 if(optionaluser.isPresent())
		 return true;
	 else
		 return false;
	 
	
	}
	

}
