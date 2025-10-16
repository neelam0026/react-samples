package com.stackroute.bankapp.repository.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stackroute.bankapp.model.Customer;
import com.stackroute.bankapp.repository.CustomerRepo;

@Service
public class CustomerImpl {

	
	@Autowired
	CustomerRepo custrepo;
	
	public Customer addCustomer(Customer customer)
	{
		return custrepo.save(customer);
	}
	
	public List<Customer> getall()
	{
		return custrepo.findAll();
	}
}
