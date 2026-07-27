import pytest
from contract import PredictionMarketContract

def test_contract_initialization():
    pm = PredictionMarketContract()
    assert isinstance(pm, PredictionMarketContract)

def test_current_timestamp_returns_int():
    pm = PredictionMarketContract()
    ts = pm._current_timestamp()
    assert isinstance(ts, int)
