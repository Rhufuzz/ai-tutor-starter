from flask import Flask, request, jsonify
import sympy as sp

app = Flask(__name__)

@app.route('/verify', methods=['POST'])
def verify():
    data = request.get_json() or {}
    question = data.get('question','')
    try:
        parsed = sp.sympify(question)
        val = parsed.evalf()
        return jsonify({'verified': True, 'explanation': f'Evaluated expression: {val}'})
    except Exception as e:
        return jsonify({'verified': False, 'error': str(e)})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
