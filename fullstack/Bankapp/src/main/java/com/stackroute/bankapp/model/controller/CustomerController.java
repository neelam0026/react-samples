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

import com.stackroute.bankapp.model.Customer;
import com.stackroute.bankapp.repository.service.CustomerImpl;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/customer/api/v1")
public class CustomerController {
	
	@Autowired
	CustomerImpl customerservice;
	
	@PostMapping
	public ResponseEntity<?> addcustomer(@RequestBody Customer customer,HttpSession session)
	{
		String useremail=(String) session.getAttribute("userloggedin");
		Customer customerresult = customerservice.addCustomer(customer);
		return new ResponseEntity(customerresult,HttpStatus.CREATED);
		
	}
	
	@GetMapping("/view")
	public ResponseEntity viewcustomer()
	{
		List<Customer> customers=customerservice.getall();
		
		return new ResponseEntity(customers,HttpStatus.OK);
	}

}
