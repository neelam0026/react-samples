package com.stackroute.bankapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.stackroute.bankapp.model.Bank;

public interface BankRepo extends JpaRepository<Bank,String> {

}
