package com.stackroute.bankapp.model.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.stackroute.bankapp.model.Bank;
import com.stackroute.bankapp.repository.service.BankImpl;

@RestController
@RequestMapping("/bank/api/v1")
public class BankController {
	
	@Autowired
	BankImpl bankservice;
	
	@PostMapping
	public ResponseEntity<?> addBank(@RequestBody Bank bank)
	{
		Bank bankresult=bankservice.addBank(bank);
		return new ResponseEntity(bankresult,HttpStatus.CREATED);
	}
	
	@GetMapping
	public ResponseEntity getall()
	
	{
		List<Bank> banks = bankservice.getallBanks();
		return new ResponseEntity(banks,HttpStatus.OK);
		
	}
	

}
