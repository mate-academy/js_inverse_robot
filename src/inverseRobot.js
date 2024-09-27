'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newObj = {};
  const values = Object.values(robot);
  const keys = Object.keys(robot);

  for (let i = 0; i < keys.length; i++) {
    newObj[values[i]] = keys[i];

    for (let j = i + 1; j < keys.length; j++) {
      if (values[i] === values[j]) {
        return null;
      }
    }
  }

  return newObj;
}

module.exports = inverseRobot;
