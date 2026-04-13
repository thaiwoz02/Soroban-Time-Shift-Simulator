//! Time Shift Contract
//! Stores a simulated time offset and exposes helpers for time-dependent logic.

#![no_std]
use soroban_sdk::{contract, contractimpl, Env, Symbol, symbol_short};

const OFFSET_KEY: Symbol = symbol_short!("OFFSET");

#[contract]
pub struct TimeShiftContract;

#[contractimpl]
impl TimeShiftContract {
    /// Set the time offset (in seconds) relative to ledger timestamp.
    pub fn set_offset(env: Env, offset: i64) {
        env.storage().instance().set(&OFFSET_KEY, &offset);
    }

    /// Get the current time offset.
    pub fn get_offset(env: Env) -> i64 {
        env.storage().instance().get(&OFFSET_KEY).unwrap_or(0)
    }

    /// Get the simulated current time (ledger time + offset).
    pub fn simulated_time(env: Env) -> u64 {
        let offset: i64 = env.storage().instance().get(&OFFSET_KEY).unwrap_or(0);
        let ledger_time = env.ledger().timestamp();
        (ledger_time as i64 + offset) as u64
    }

    /// Reset the offset to zero.
    pub fn reset(env: Env) {
        env.storage().instance().set(&OFFSET_KEY, &0i64);
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::Env;

    #[test]
    fn test_offset() {
        let env = Env::default();
        let contract_id = env.register_contract(None, TimeShiftContract);
        let client = TimeShiftContractClient::new(&env, &contract_id);

        client.set_offset(&3600);
        assert_eq!(client.get_offset(), 3600);

        client.reset();
        assert_eq!(client.get_offset(), 0);
    }
}
