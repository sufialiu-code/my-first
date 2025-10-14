import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';

export default function BettingCalculatorScreen() {
  const [stake, setStake] = useState('');
  const [odds, setOdds] = useState('');
  const [result, setResult] = useState(null);

  const calculateBet = () => {
    const stakeAmount = parseFloat(stake);
    const oddsValue = parseFloat(odds);

    if (isNaN(stakeAmount) || isNaN(oddsValue) || stakeAmount <= 0 || oddsValue <= 0) {
      setResult({
        error: 'Please enter valid positive numbers for stake and odds',
      });
      return;
    }

    const potentialReturn = stakeAmount * oddsValue;
    const profit = potentialReturn - stakeAmount;

    setResult({
      stake: stakeAmount.toFixed(2),
      odds: oddsValue.toFixed(2),
      potentialReturn: potentialReturn.toFixed(2),
      profit: profit.toFixed(2),
    });
  };

  const clearCalculator = () => {
    setStake('');
    setOdds('');
    setResult(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Virtual Soccer</Text>
          <Text style={styles.headerSubtitle}>Betting Calculator</Text>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Stake Amount ($)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter stake amount"
            keyboardType="decimal-pad"
            value={stake}
            onChangeText={setStake}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Odds (Decimal)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter odds (e.g., 2.5)"
            keyboardType="decimal-pad"
            value={odds}
            onChangeText={setOdds}
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.calculateButton} onPress={calculateBet}>
            <Text style={styles.calculateButtonText}>Calculate</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={clearCalculator}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultContainer}>
            {result.error ? (
              <Text style={styles.errorText}>{result.error}</Text>
            ) : (
              <>
                <Text style={styles.resultTitle}>Bet Summary</Text>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Stake:</Text>
                  <Text style={styles.resultValue}>${result.stake}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Odds:</Text>
                  <Text style={styles.resultValue}>{result.odds}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Potential Return:</Text>
                  <Text style={styles.resultValueHighlight}>${result.potentialReturn}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Profit:</Text>
                  <Text style={styles.resultValueProfit}>${result.profit}</Text>
                </View>
              </>
            )}
          </View>
        )}

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>How to use:</Text>
          <Text style={styles.infoText}>
            1. Enter your stake amount (how much you want to bet)
          </Text>
          <Text style={styles.infoText}>
            2. Enter the decimal odds (e.g., 2.5 means you get $2.50 for every $1)
          </Text>
          <Text style={styles.infoText}>
            3. Tap Calculate to see your potential returns
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingVertical: 20,
    backgroundColor: '#2ecc71',
    borderRadius: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 18,
    color: '#fff',
    marginTop: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 30,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: '#2ecc71',
    padding: 15,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 8,
    marginLeft: 10,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultLabel: {
    fontSize: 16,
    color: '#666',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  resultValueHighlight: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  resultValueProfit: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 16,
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
    lineHeight: 20,
  },
});
