import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';

export default function MainScreen() {
  // state for the 3 inputs (TextInput gives us text, so they start as empty strings)
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // state for the results
  const [pay, setPay] = useState(0);
  const [overtimePay, setOvertimePay] = useState(0);
  const [totalPay, setTotalPay] = useState(0);
  const [tax, setTax] = useState(0);

  // state for the error message
  const [errorMessage, setErrorMessage] = useState('');

  function calculatePay() {
    // check 1: no empty fields
    if (hours.trim() === '' || rate.trim() === '' || taxRate.trim() === '') {
      setErrorMessage('Please fill in all 3 fields.');
      return;
    }

    // turn the text into numbers
    const hoursNum = Number(hours);
    const rateNum = Number(rate);
    const taxRateNum = Number(taxRate);

    // check 2: they have to be real numbers
    if (isNaN(hoursNum) || isNaN(rateNum) || isNaN(taxRateNum)) {
      setErrorMessage('Please enter valid numbers only.');
      return;
    }

    // check 3: no negatives, tax rate can't be over 100
    if (hoursNum < 0 || rateNum < 0 || taxRateNum < 0 || taxRateNum > 100) {
      setErrorMessage('Numbers cannot be negative and tax rate must be 0 to 100.');
      return;
    }

    // pay rules from the spec
    let regularPay = 0;
    let overtime = 0;

    if (hoursNum <= 40) {
      regularPay = hoursNum * rateNum;
      overtime = 0;
    } else {
      regularPay = 40 * rateNum;
      overtime = (hoursNum - 40) * rateNum * 1.5;
    }

    const total = regularPay + overtime;
    // tax is on regular pay, tax rate typed as a percent so divide by 100
    const taxAmount = regularPay * (taxRateNum / 100);

    // save the results in state so the screen updates
    setPay(regularPay);
    setOvertimePay(overtime);
    setTotalPay(total);
    setTax(taxAmount);
    setErrorMessage('');
  }

  return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      {/* title with 2 colours */}
      <Text style={styles.title}>
        Pay <Text style={styles.titlePink}>Calculator</Text>
      </Text>

      {/* input box */}
      <View style={styles.card}>
        <Text style={styles.label}>Hours worked</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="e.g. 45"
          value={hours}
          onChangeText={setHours}
        />

        <Text style={styles.label}>Hourly rate ($)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="e.g. 20"
          value={rate}
          onChangeText={setRate}
        />

        <Text style={styles.label}>Tax rate (%)</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="e.g. 13"
          value={taxRate}
          onChangeText={setTaxRate}
        />

        <Pressable style={styles.button} onPress={calculatePay}>
          <Text style={styles.buttonText}>Calculate</Text>
        </Pressable>
      </View>

      {errorMessage !== '' && <Text style={styles.error}>{errorMessage}</Text>}

      {/* results box */}
      <View style={[styles.card, styles.results]}>
        <Text style={styles.resultsTitle}>Results</Text>
        <Text style={styles.resultText}>Pay: ${pay.toFixed(2)}</Text>
        <Text style={styles.resultText}>Overtime Pay: ${overtimePay.toFixed(2)}</Text>
        <Text style={styles.resultText}>Total Pay: ${totalPay.toFixed(2)}</Text>
        <Text style={styles.resultText}>Tax: ${tax.toFixed(2)}</Text>
      </View>
    </ScrollView>
  );
}

// colours picked from my background picture
const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: { padding: 20 },
  title: {
    alignSelf: 'center',
    fontFamily: 'sans-serif',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D27FB6',
    backgroundColor: 'rgba(255, 253, 248, 0.75)',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EFC7B0',
    marginBottom: 20,
  },
  titlePink: { color: '#D27FB6' },
  card: {
    backgroundColor: 'rgba(255, 253, 248, 0.75)',
    borderWidth: 1,
    borderColor: '#EFC7B0',
    borderRadius: 15,
    padding: 20,
  },
  label: {
    fontFamily: 'sans-serif',
    fontSize: 13,
    fontWeight: 'bold',
    color: '#5E9A6E',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    fontFamily: 'sans-serif',
    fontSize: 15,
    color: '#55663A',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderWidth: 1,
    borderColor: '#EFC7B0',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#B7DDB9',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: { fontFamily: 'sans-serif', color: '#3E6B4A', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  error: {
    fontFamily: 'sans-serif',
    color: '#C2416B',
    textAlign: 'center',
    backgroundColor: 'rgba(255, 253, 248, 0.75)',
    borderWidth: 1,
    borderColor: '#E9A3B8',
    borderRadius: 10,
    padding: 8,
    marginTop: 15,
  },
  results: { marginTop: 20 },
  resultsTitle: {
    fontFamily: 'sans-serif',
    fontSize: 14,
    fontWeight: 'bold',
    color: '#D27FB6',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  resultText: { fontFamily: 'sans-serif', fontSize: 17, color: '#55663A', marginBottom: 8 },
});