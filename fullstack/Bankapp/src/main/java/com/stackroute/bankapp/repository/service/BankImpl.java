package com.stackroute.bankapp.repository.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.stackroute.bankapp.model.Bank;
import com.stackroute.bankapp.repository.BankRepo;

@Service
public class BankImpl {
	
	@Autowired
	BankRepo bankrepo;
	
	public Bank addBank(Bank bank)
	{
		return bankrepo.save(bank);
	}

	public List<Bank> getallBanks()
	{
		return bankrepo.findAll();
	}
	
	
	
}
