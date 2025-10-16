package com.stackroute.bankapp.model.controller;
import java.util.Date;
import java.util.HashMap;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stackroute.bankapp.model.UserProfile;
import com.stackroute.bankapp.repository.service.AuthorizeService;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;


@RestController
@RequestMapping("/authorize/api")
public class MyAuthorizeController {

	@Autowired
	AuthorizeService authorservice;
	
	@PostMapping
	public ResponseEntity<?> saveUser(@RequestBody UserProfile profile)
	{
		UserProfile resultprofile=authorservice.addUser(profile);
		return new ResponseEntity(resultprofile,HttpStatus.CREATED);
	}
	
	@PostMapping("/login")
	public ResponseEntity<?> validate(@RequestBody UserProfile profile)
	{
		boolean isExist=authorservice.validateUser(profile);
		
		if (isExist)
		{
			HashMap map=new HashMap();
			String tokendata=generateToken(profile);
			map.put("token",tokendata);
			return new ResponseEntity(map,HttpStatus.OK);
			
		}
		else
		{
			return new ResponseEntity("Not Authorized", HttpStatus.UNAUTHORIZED);
		}
	}
	
	
	private String generateToken(UserProfile userobj)
	{
		
		long expiry=10_000_00;
		
		return Jwts.builder().setSubject( userobj.getEmailId())
						.setAudience(userobj.getEmailId())
						.setIssuedAt(new Date(System.currentTimeMillis()))
						.setExpiration(new Date(System.currentTimeMillis()+ expiry))
						.signWith(SignatureAlgorithm.HS256, "twmarykey")
						.compact();
			
		
		
	}
	
	
	
}
