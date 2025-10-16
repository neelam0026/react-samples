package com.stackroute.bankapp.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;

@Entity
public class Customer {
	
@Id
int acccountNumber;

String customerName;

@ManyToOne
Bank bank;

public Bank getBank() {
	return bank;
}
public void setBank(Bank bank) {
	this.bank = bank;
}
public int getAcccountNumber() {
	return acccountNumber;
}
public void setAcccountNumber(int acccountNumber) {
	this.acccountNumber = acccountNumber;
}
public String getCustomerName() {
	return customerName;
}
public void setCustomerName(String customerName) {
	this.customerName = customerName;
}



}
