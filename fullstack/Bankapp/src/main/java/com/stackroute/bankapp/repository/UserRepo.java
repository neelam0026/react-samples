package com.stackroute.bankapp.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.stackroute.bankapp.model.UserProfile;

public interface UserRepo extends JpaRepository<UserProfile,String> {
	
	Optional<UserProfile> findByEmailIdAndPassword(String emailid,String password);

}
