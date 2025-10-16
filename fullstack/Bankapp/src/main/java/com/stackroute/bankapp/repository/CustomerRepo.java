package com.stackroute.bankapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.stackroute.bankapp.model.Customer;

public interface CustomerRepo extends JpaRepository<Customer,Integer>{

}
