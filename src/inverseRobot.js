'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const revers = {};
  const values = Object.values(robot);
  const keys = Object.keys(robot);

  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      if (values[i] === values[j]) {
        return null;
      }
    };

    revers[values[i]] = keys[i];
  }

  return revers;
}

module.exports = inverseRobot;
