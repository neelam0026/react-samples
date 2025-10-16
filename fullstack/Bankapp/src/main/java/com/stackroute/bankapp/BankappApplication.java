package com.stackroute.bankapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;

import com.stackroute.bankapp.filter.CustomerFilter;

@SpringBootApplication
public class BankappApplication {

	public static void main(String[] args) {
		SpringApplication.run(BankappApplication.class, args);
	}
	
//	@Bean
//	public FilterRegistrationBean getFilter()
//	{
//		
//		FilterRegistrationBean filterbean=new FilterRegistrationBean();
//		filterbean.setFilter(new CustomerFilter());
//		filterbean.addUrlPatterns("/customer/api/v1/view");
//		return filterbean;
//		
//	}

}
