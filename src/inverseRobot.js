'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reverseObject = {};

  for (const key in robot) {
    const reverseKey = robot[key];
    const reverseValue = key;

    if (reverseObject.hasOwnProperty(reverseKey)) {
      return null;
    }
    reverseObject[reverseKey] = reverseValue;
  }

  return reverseObject;
}

module.exports = inverseRobot;
