//! Vesting Contract — example time-dependent contract for simulator testing.

#![no_std]
use soroban_sdk::{contract, contractimpl, Env, Address, symbol_short, Symbol};

const START_KEY: Symbol = symbol_short!("START");
const DURATION_KEY: Symbol = symbol_short!("DURATION");
const AMOUNT_KEY: Symbol = symbol_short!("AMOUNT");
const BENEFICIARY_KEY: Symbol = symbol_short!("BENEF");

#[contract]
pub struct VestingContract;

#[contractimpl]
impl VestingContract {
    /// Initialize the vesting schedule.
    pub fn initialize(env: Env, beneficiary: Address, amount: i128, duration_secs: u64) {
        let start = env.ledger().timestamp();
        env.storage().instance().set(&START_KEY, &start);
        env.storage().instance().set(&DURATION_KEY, &duration_secs);
        env.storage().instance().set(&AMOUNT_KEY, &amount);
        env.storage().instance().set(&BENEFICIARY_KEY, &beneficiary);
    }

    /// Returns the vested amount based on current ledger time.
    pub fn vested_amount(env: Env) -> i128 {
        let start: u64 = env.storage().instance().get(&START_KEY).unwrap_or(0);
        let duration: u64 = env.storage().instance().get(&DURATION_KEY).unwrap_or(1);
        let amount: i128 = env.storage().instance().get(&AMOUNT_KEY).unwrap_or(0);

        let now = env.ledger().timestamp();
        if now <= start {
            return 0;
        }
        let elapsed = now - start;
        if elapsed >= duration {
            return amount;
        }
        amount * elapsed as i128 / duration as i128
    }

    /// Check if vesting is complete.
    pub fn is_fully_vested(env: Env) -> bool {
        let start: u64 = env.storage().instance().get(&START_KEY).unwrap_or(0);
        let duration: u64 = env.storage().instance().get(&DURATION_KEY).unwrap_or(1);
        env.ledger().timestamp() >= start + duration
    }
}
