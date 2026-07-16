def check_eligibility(user, scheme):
    # Age check
    if user.get('age'):
        age = int(user['age'])
        if scheme['min_age'] and age < scheme['min_age']: return False
        if scheme['max_age'] and age > scheme['max_age']: return False

    # Income check
    if user.get('income_annual') and scheme['max_income_limit']:
        if float(user['income_annual']) > float(scheme['max_income_limit']):
            return False

    # Gender check
    if scheme['gender_eligibility'] != 'All':
        if user.get('gender') != scheme['gender_eligibility']:
            return False

    return True

def get_recommendations(user, all_schemes):
    return [s for s in all_schemes if check_eligibility(user, s)]